// WARNING: Passwords are stored in plain text. This is for demo/MVP use only.

import { getUsers, saveUser, setSession, clearSession } from './storage';
import { v4 as uuidv4 } from 'uuid';

/**
 * Authenticate a user by username and password.
 * @param {string} username
 * @param {string} password
 * @returns {object} session object
 */
export function login(username, password) {
  if (username === 'admin' && password === 'admin') {
    const session = {
      userId: 'admin',
      username: 'admin',
      displayName: 'Site Owner',
      role: 'admin',
    };
    setSession(session);
    return session;
  }

  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (user) {
    const session = {
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
      role: user.role,
    };
    setSession(session);
    return session;
  }

  throw new Error('Invalid username or password.');
}

/**
 * Register a new user account.
 * @param {string} displayName
 * @param {string} username
 * @param {string} password
 * @returns {object} session object
 */
export function register(displayName, username, password) {
  if (!displayName || !username || !password) {
    throw new Error('All fields are required.');
  }

  if (username === 'admin') {
    throw new Error('Username already exists.');
  }

  const users = getUsers();
  const existing = users.find((u) => u.username === username);

  if (existing) {
    throw new Error('Username already exists.');
  }

  const user = {
    id: uuidv4(),
    displayName,
    username,
    password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };

  saveUser(user);

  const session = {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
    role: 'user',
  };

  setSession(session);
  return session;
}

/**
 * Log out the current user by clearing the session.
 */
export function logout() {
  clearSession();
}
