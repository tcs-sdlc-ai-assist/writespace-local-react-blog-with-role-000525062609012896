import React from 'react';
import { Link } from 'react-router-dom';
import { getSession } from '../utils/storage';
import { getAvatar } from './Avatar';

/**
 * Guest / public navigation bar for WriteSpace.
 * Shows brand on the left; login/register links when unauthenticated,
 * or avatar + dashboard link when authenticated.
 */
export default function PublicNavbar() {
  const session = getSession();
  const isAuthenticated = session !== null;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          WriteSpace
        </Link>

        {/* Right side */}
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            {getAvatar(session.role)}
            <span className="hidden text-sm font-medium text-gray-700 sm:inline">
              {session.name || session.username || 'User'}
            </span>
            <Link
              to={session.role === 'admin' ? '/admin' : '/blogs'}
              className="ml-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Dashboard
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-indigo-600"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
