import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getAvatar } from './Avatar';
import { logout } from '../utils/auth';
import { getSession } from '../utils/storage';

const ADMIN_LINKS = [
  { label: 'All Blogs', path: '/blogs' },
  { label: 'Write', path: '/write' },
  { label: 'Dashboard', path: '/admin' },
  { label: 'Users', path: '/users' },
];

const USER_LINKS = [
  { label: 'All Blogs', path: '/blogs' },
  { label: 'Write', path: '/write' },
];

/**
 * Authenticated navigation bar for WriteSpace.
 * Reads the current session from localStorage and renders role-based nav links,
 * a brand link, and an avatar dropdown with logout.
 */
export default function Navbar() {
  const session = getSession();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = session?.role === 'admin' ? ADMIN_LINKS : USER_LINKS;

  /* Close the avatar dropdown when clicking outside */
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleLogout() {
    logout();
    setDropdownOpen(false);
    navigate('/');
  }

  /**
   * Returns the className string for a nav link, highlighting the active route.
   * @param {string} path - The link's target path.
   * @returns {string} Tailwind class string.
   */
  function linkClass(path) {
    const isActive = location.pathname === path;
    const base =
      'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150';
    return isActive
      ? `${base} bg-indigo-100 text-indigo-700`
      : `${base} text-gray-600 hover:bg-gray-100 hover:text-gray-900`;
  }

  if (!session) {
    return null;
  }

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left — Brand */}
          <div className="flex-shrink-0">
            <Link
              to="/blogs"
              className="text-xl font-bold text-indigo-600 tracking-tight"
            >
              WriteSpace
            </Link>
          </div>

          {/* Center — Desktop nav links */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={linkClass(link.path)}
                aria-current={
                  location.pathname === link.path ? 'page' : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right — Avatar chip + dropdown */}
          <div className="flex items-center gap-3">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                {getAvatar(session.role)}
                <span className="hidden sm:inline">{session.displayName}</span>
                <svg
                  className={`h-4 w-4 text-gray-400 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-44 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                  role="menu"
                  aria-label="User menu"
                >
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-500 truncate">
                      Signed in as
                    </p>
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {session.displayName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                    role="menuitem"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 md:hidden"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav links */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-200 ease-in-out ${mobileOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="space-y-1 px-4 pb-3 pt-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block ${linkClass(link.path)}`}
              aria-current={
                location.pathname === link.path ? 'page' : undefined
              }
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
