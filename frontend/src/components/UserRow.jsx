import React from 'react';
import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * Formats an ISO date string or Date object into a readable locale string.
 *
 * @param {string|Date} dateValue - The date to format.
 * @returns {string} A formatted date string (e.g. "Jan 15, 2025").
 */
function formatDate(dateValue) {
  if (!dateValue) return '—';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Role badge color lookup — maps role to Tailwind pill classes.
 */
const ROLE_BADGE_CLASSES = {
  admin:
    'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300',
  user:
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300',
};

/**
 * Returns the Tailwind classes for a role badge pill.
 *
 * @param {string} role
 * @returns {string}
 */
function getRoleBadgeClasses(role) {
  return ROLE_BADGE_CLASSES[role] || ROLE_BADGE_CLASSES.user;
}

/**
 * UserRow — renders a single user as a responsive table row (desktop) / card (mobile).
 *
 * @param {object} props
 * @param {object} props.user - The user object.
 * @param {object} props.session - The current admin session.
 * @param {Function} props.onDelete - Callback invoked with the user id on confirmed delete.
 */
function UserRow({ user, session, onDelete }) {
  const isDefaultAdmin = user.username === 'admin';
  const isSelf = user.id === session.userId;
  const deleteDisabled = isDefaultAdmin || isSelf;

  const tooltipText = isDefaultAdmin
    ? 'Cannot delete default admin'
    : isSelf
      ? 'Cannot delete your own account'
      : '';

  const handleDelete = () => {
    if (deleteDisabled) return;
    if (window.confirm('Are you sure you want to delete this user?')) {
      onDelete(user.id);
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Desktop: table row (hidden below md)                               */
  /* ------------------------------------------------------------------ */
  const desktopRow = (
    <tr className="hidden md:table-row border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
      {/* Avatar + name */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {getAvatar(user.role)}
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">
              {user.displayName}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
              {user.username}
            </p>
          </div>
        </div>
      </td>

      {/* Role badge */}
      <td className="px-4 py-3">
        <span
          className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${getRoleBadgeClasses(user.role)}`}
        >
          {user.role}
        </span>
      </td>

      {/* Created date */}
      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">
        {formatDate(user.createdAt)}
      </td>

      {/* Delete action */}
      <td className="px-4 py-3 text-right">
        <div className="relative inline-block group">
          <button
            type="button"
            disabled={deleteDisabled}
            onClick={handleDelete}
            aria-label={`Delete user ${user.displayName}`}
            className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
              deleteDisabled
                ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </button>
          {deleteDisabled && tooltipText && (
            <span
              role="tooltip"
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block whitespace-nowrap rounded bg-gray-900 dark:bg-gray-100 px-2 py-1 text-xs text-white dark:text-gray-900 shadow-lg pointer-events-none z-10"
            >
              {tooltipText}
            </span>
          )}
        </div>
      </td>
    </tr>
  );

  /* ------------------------------------------------------------------ */
  /*  Mobile: card (hidden at md and above)                              */
  /* ------------------------------------------------------------------ */
  const mobileCard = (
    <div className="md:hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        {getAvatar(user.role)}
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">
            {user.displayName}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {user.username}
          </p>
        </div>
        <span
          className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full shrink-0 ${getRoleBadgeClasses(user.role)}`}
        >
          {user.role}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Created {formatDate(user.createdAt)}
        </span>

        <div className="relative inline-block group">
          <button
            type="button"
            disabled={deleteDisabled}
            onClick={handleDelete}
            aria-label={`Delete user ${user.displayName}`}
            className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
              deleteDisabled
                ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </button>
          {deleteDisabled && tooltipText && (
            <span
              role="tooltip"
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block whitespace-nowrap rounded bg-gray-900 dark:bg-gray-100 px-2 py-1 text-xs text-white dark:text-gray-900 shadow-lg pointer-events-none z-10"
            >
              {tooltipText}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {desktopRow}
      {mobileCard}
    </>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    password: PropTypes.string,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date),
    ]),
  }).isRequired,
  session: PropTypes.shape({
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UserRow;
