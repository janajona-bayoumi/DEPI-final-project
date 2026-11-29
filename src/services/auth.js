const USERS_KEY = "mq_users";
const SESSION_KEY = "mq_session";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export async function registerUser({ name, email, phone, password }) {
  const users = read(USERS_KEY, []);
  const exists = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
  if (exists) return { ok: false, error: "EMAIL_EXISTS" };

  users.push({ id: String(Date.now()), name, email, phone, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true };
}

export async function loginUser({ email, password }) {
  const users = read(USERS_KEY, []);
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!user) return { ok: false, error: "INVALID_CREDENTIALS" };

  const session = { id: user.id, name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, user: session };
}

export async function getSession() {
  return read(SESSION_KEY, null);
}

export async function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  return { ok: true };
}
