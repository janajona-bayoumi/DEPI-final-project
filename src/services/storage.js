const KEYS = {
  APPOINTMENTS: "mediqueue:appointments",
  QUEUES: "mediqueue:queues",
  RATINGS: "mediqueue:ratings",
  STAFF_GUARD: "mediqueue:staffGuard",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const loadAppointments = () => read(KEYS.APPOINTMENTS, []);
export const saveAppointments = (list) => write(KEYS.APPOINTMENTS, list);

export const loadQueues = () => read(KEYS.QUEUES, {});
export const saveQueues = (map) => write(KEYS.QUEUES, map);

export const loadRatings = () => read(KEYS.RATINGS, {});
export const saveRatings = (map) => write(KEYS.RATINGS, map);

export const queueKey = (doctorId, date) => `${doctorId}_${date}`;

export const loadStaffGuard = () =>
  read(KEYS.STAFF_GUARD, { failed: 0, lockedUntil: 0 });
export const saveStaffGuard = (guard) => write(KEYS.STAFF_GUARD, guard);

const UNLOCK_KEY = "mediqueue:staffUnlocked";

export function isStaffUnlocked() {
  try {
    return sessionStorage.getItem(UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function setStaffUnlocked(value) {
  try {
    if (value) sessionStorage.setItem(UNLOCK_KEY, "1");
    else sessionStorage.removeItem(UNLOCK_KEY);
    return true;
  } catch {
    return false;
  }
}

export function clearAll() {
  try {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
    return true;
  } catch {
    return false;
  }
}

export function subscribe(callback) {
  if (typeof window === "undefined") return () => {};
  const watched = Object.values(KEYS);
  const handler = (event) => {
    if (event.key === null || watched.includes(event.key)) callback();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}
