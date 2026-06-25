import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getUsers, saveUser, deleteUser, getSession } from '../utils/storage';
import UserRow from '../components/UserRow';
import { getAvatar } from '../components/Avatar';

/**
 * Hard-coded admin row displayed at the top of the user list.
 * This represents the built-in site owner account.
 */
const DEFAULT_ADMIN = {
  id: 'admin',
  displayName: 'Site Owner',
  username: 'admin',
  role: 'admin',
  createdAt: 'N/A',
};

/**
 * Initial state for the create-user form fields.
 */
const EMPTY_FORM = {
  displayName: '',
  username: '',
  password: '',
  role: 'user',
};

/**
 * UserManagement — admin page for listing, creating, and deleting users.
 *
 * @returns {JSX.Element}
 */
function UserManagement() {
  const [users, setUsers] = useState(() => getUsers());
  const [session] = useState(() => getSession());
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [showForm, setShowForm] = useState(false);

  /** Refresh the users list from localStorage. */
  const refreshUsers = useCallback(() => {
    setUsers(getUsers());
  }, []);

  /**
   * Handle changes to any form input/select.
   *
   * @param {React.ChangeEvent<HTMLInputElement|HTMLSelectElement>} e
   */
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  /**
   * Validate and create a new user, then persist via saveUser.
   *
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleCreateUser = (e) => {
    e.preventDefault();

    const { displayName, username, password, role } = form;

    // Validate required fields
    if (!displayName.trim() || !username.trim() || !password.trim()) {
      setFormError('All fields are required.');
      return;
    }

    // Disallow the reserved "admin" username
    if (username.trim().toLowerCase() === 'admin') {
      setFormError('Username "admin" is reserved.');
      return;
    }

    // Check for duplicate username among existing users
    const existingUsernames = users.map((u) => u.username.toLowerCase());
    if (existingUsernames.includes(username.trim().toLowerCase())) {
      setFormError('A user with that username already exists.');
      return;
    }

    try {
      const newUser = {
        id: uuidv4(),
        displayName: displayName.trim(),
        username: username.trim(),
        password,
        role,
        createdAt: new Date().toISOString(),
      };

      saveUser(newUser);
      refreshUsers();
      setForm(EMPTY_FORM);
      setShowForm(false);
      setFormError('');
    } catch (err) {
      setFormError(err.message || 'Failed to create user. Please try again.');
    }
  };

  /**
   * Delete a user by id and refresh the list.
   *
   * @param {string} userId
   */
  const handleDelete = useCallback(
    (userId) => {
      deleteUser(userId);
      refreshUsers();
    },
    [refreshUsers],
  );

  /** Toggle the create-user form visibility. */
  const toggleForm = () => {
    setShowForm((prev) => !prev);
    setFormError('');
    if (showForm) setForm(EMPTY_FORM);
  };

  const allUsers = [DEFAULT_ADMIN, ...users];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* ---------------------------------------------------------------- */}
      {/*  Header                                                          */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            User Management
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {allUsers.length} {allUsers.length === 1 ? 'user' : 'users'} total
          </p>
        </div>

        <button
          type="button"
          onClick={toggleForm}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
        >
          {showForm ? (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              Cancel
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add User
            </>
          )}
        </button>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/*  Create User Form                                                */}
      {/* ---------------------------------------------------------------- */}
      {showForm && (
        <div className="mb-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Create New User
          </h2>

          {formError && (
            <div
              role="alert"
              className="mb-4 rounded-md bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-700 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Display Name */}
              <div>
                <label
                  htmlFor="create-displayName"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Display Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="create-displayName"
                  name="displayName"
                  type="text"
                  required
                  aria-required="true"
                  value={form.displayName}
                  onChange={handleFormChange}
                  placeholder="Jane Doe"
                  className="block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Username */}
              <div>
                <label
                  htmlFor="create-username"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Username <span aria-hidden="true">*</span>
                </label>
                <input
                  id="create-username"
                  name="username"
                  type="text"
                  required
                  aria-required="true"
                  value={form.username}
                  onChange={handleFormChange}
                  placeholder="janedoe"
                  className="block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="create-password"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Password <span aria-hidden="true">*</span>
                </label>
                <input
                  id="create-password"
                  name="password"
                  type="password"
                  required
                  aria-required="true"
                  value={form.password}
                  onChange={handleFormChange}
                  placeholder="••••••••"
                  className="block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              {/* Role */}
              <div>
                <label
                  htmlFor="create-role"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Role
                </label>
                <select
                  id="create-role"
                  name="role"
                  value={form.role}
                  onChange={handleFormChange}
                  className="block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
              >
                Create User
              </button>
              <button
                type="button"
                onClick={toggleForm}
                className="inline-flex items-center rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {/*  Desktop Table (md+)                                             */}
      {/* ---------------------------------------------------------------- */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
              >
                User
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
              >
                Role
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
              >
                Created
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {allUsers.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                session={session || { userId: '' }}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/*  Mobile Card Layout (below md)                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="md:hidden space-y-4">
        {allUsers.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            session={session || { userId: '' }}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Empty state when no custom users exist */}
      {users.length === 0 && (
        <div className="mt-8 text-center py-12">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <h3 className="mt-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
            No custom users yet
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Get started by adding a new user.
          </p>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add User
          </button>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
