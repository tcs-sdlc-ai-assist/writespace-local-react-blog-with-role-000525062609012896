import React from 'react';

/**
 * Returns a styled avatar element based on the user's role.
 *
 * @param {string} role - The user role ('admin' | 'user' | any other string).
 * @returns {JSX.Element} A <span> with the role-appropriate emoji and background color.
 */
export function getAvatar(role) {
  const isAdmin = role === 'admin';

  const emoji = isAdmin ? '👑' : '📖';
  const bgClass = isAdmin ? 'bg-violet-500' : 'bg-indigo-500';

  return (
    <span
      className={`${bgClass} text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold`}
      aria-label={isAdmin ? 'Admin avatar' : 'User avatar'}
    >
      {emoji}
    </span>
  );
}
