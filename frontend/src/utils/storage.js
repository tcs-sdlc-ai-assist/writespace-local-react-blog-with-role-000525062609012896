// WARNING: Passwords are stored in plain text. This is for demo/MVP use only.

const USERS_KEY = 'writespace_users';
const POSTS_KEY = 'writespace_posts';
const SESSION_KEY = 'writespace_session';

/**
 * Retrieve all users from localStorage.
 * @returns {Array} Parsed array of user objects, or [] on error/missing.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

/**
 * Append a user object to the users array in localStorage.
 * @param {Object} user - The user object to save.
 */
export function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Remove a user by id from the users array in localStorage.
 * @param {string|number} id - The id of the user to delete.
 */
export function deleteUser(id) {
  const users = getUsers().filter((user) => user.id !== id);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Retrieve all posts from localStorage.
 * @returns {Array} Parsed array of post objects, or [] on error/missing.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

/**
 * Upsert a post: if a post with the same id exists, update it; otherwise append.
 * @param {Object} post - The post object to save (must have an `id` property).
 */
export function savePost(post) {
  const posts = getPosts();
  const index = posts.findIndex((p) => p.id === post.id);
  if (index !== -1) {
    posts[index] = post;
  } else {
    posts.push(post);
  }
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Remove a post by id from the posts array in localStorage.
 * @param {string|number} id - The id of the post to delete.
 */
export function deletePost(id) {
  const posts = getPosts().filter((post) => post.id !== id);
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Retrieve the current session from localStorage.
 * @returns {Object|null} Parsed session object, or null on error/missing.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Save a session object to localStorage.
 * @param {Object} session - The session object to persist.
 */
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Remove the session key from localStorage.
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
