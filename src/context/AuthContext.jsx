import { createContext, useContext, useEffect, useState } from 'react';

// A LocalStorage-only mock authentication system — no external backend,
// matching the PDF's stated technology list. Same external shape as a
// real auth provider (user, loading, signUp, signIn, signOut), so every
// page consuming useAuth() works unchanged.
//
// IMPORTANT — demo only, not secure: passwords are stored in plain text
// in the browser's LocalStorage. Fine for a UI demo / internship project;
// never do this for a real product.
const USERS_KEY = 'marketa_users';
const SESSION_KEY = 'marketa_session';

const AuthContext = createContext(null);

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublicUser(u) {
  return { id: u.id, email: u.email, user_metadata: { full_name: u.full_name } };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const sessionId = localStorage.getItem(SESSION_KEY);
      if (sessionId) {
        const match = readUsers().find((u) => u.id === sessionId);
        if (match) setUser(toPublicUser(match));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = async (email, password, fullName) => {
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { error: { message: 'An account with this email already exists.' } };
    }
    const newUser = { id: crypto.randomUUID(), email, password, full_name: fullName };
    writeUsers([...users, newUser]);
    localStorage.setItem(SESSION_KEY, newUser.id);
    setUser(toPublicUser(newUser));
    return { error: null };
  };

  const signIn = async (email, password) => {
    const match = readUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!match) {
      return { error: { message: 'Invalid email or password.' } };
    }
    localStorage.setItem(SESSION_KEY, match.id);
    setUser(toPublicUser(match));
    return { error: null };
  };

  const signOut = async () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
