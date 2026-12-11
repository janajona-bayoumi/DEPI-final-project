// ============================================================
// staffAuth.js: demo-level staff password with a failed-attempt lockout.
// NOT real security: everything runs in the browser.
// ============================================================
import {
  loadStaffGuard,
  saveStaffGuard,
  isStaffUnlocked,
  setStaffUnlocked,
} from "./storage";

export const STAFF_MAX_ATTEMPTS = 5;
export const STAFF_LOCK_MINUTES = 5;

// Change this before the demo.
const STAFF_PASSWORD = "clinic-staff-2026";

/**
 * Current access state for the staff panel.
 * @returns {Promise<{unlocked:boolean, lockedUntil:number|null, attemptsLeft:number}>}
 */
export async function getStaffAccess() {
  const guard = loadStaffGuard();
  const locked = guard.lockedUntil > Date.now();
  return {
    unlocked: isStaffUnlocked(),
    lockedUntil: locked ? guard.lockedUntil : null,
    attemptsLeft: STAFF_MAX_ATTEMPTS - guard.failed,
  };
}

/**
 * Try to unlock the staff panel. After STAFF_MAX_ATTEMPTS wrong passwords in a row,
 * further attempts are blocked for STAFF_LOCK_MINUTES (even with the right password).
 * @param {string} password
 * @returns {Promise<{ok:true}
 *   | {ok:false, error:'WRONG_PASSWORD', attemptsLeft:number}
 *   | {ok:false, error:'LOCKED', lockedUntil:number}>}
 */
export async function unlockStaff(password) {
  const now = Date.now();
  const guard = loadStaffGuard();

  if (guard.lockedUntil > now) {
    return { ok: false, error: "LOCKED", lockedUntil: guard.lockedUntil };
  }

  if (password === STAFF_PASSWORD) {
    saveStaffGuard({ failed: 0, lockedUntil: 0 });
    setStaffUnlocked(true);
    return { ok: true };
  }

  const failed = guard.failed + 1;
  if (failed >= STAFF_MAX_ATTEMPTS) {
    const lockedUntil = now + STAFF_LOCK_MINUTES * 60 * 1000;
    saveStaffGuard({ failed: 0, lockedUntil });
    return { ok: false, error: "LOCKED", lockedUntil };
  }
  saveStaffGuard({ failed, lockedUntil: 0 });
  return {
    ok: false,
    error: "WRONG_PASSWORD",
    attemptsLeft: STAFF_MAX_ATTEMPTS - failed,
  };
}

/** Lock the staff panel again (this tab). */
export async function lockStaff() {
  setStaffUnlocked(false);
  return { ok: true };
}