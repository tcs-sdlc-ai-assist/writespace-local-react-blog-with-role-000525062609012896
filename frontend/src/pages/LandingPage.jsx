import React from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import { getPosts, getSession } from '../utils/storage';

/**
 * Public landing page for WriteSpace.
 * Displays hero, features, latest posts preview, and footer.
 */
export default function LandingPage() {
  const posts = getPosts();
  const session = getSession();
  const isAuthenticated = session !== null;

  const latestPosts = [...posts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  /**
   * Truncate text to a maximum character length, appending an ellipsis.
   * @param {string} text
   * @param {number} max
   * @returns {string}
   */
  function excerpt(text, max = 120) {
    if (!text) return '';
    if (text.length <= max) return text;
    return text.slice(0, max).trimEnd() + '…';
  }

  /**
   * Format an ISO date string to a human-readable locale date.
   * @param {string} dateStr
   * @returns {string}
   */
  function formatDate(dateStr) {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  }

  const features = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M16.5 3.5a2.121 2.121 0 113 3L12 14l-4 1 1-4 7.5-7.5z"
          />
        </svg>
      ),
      title: 'Write Freely',
      description: 'Create and share your stories with a clean, distraction-free editor.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M16 3.13a4 4 0 010 7.75M8 3.13a4 4 0 000 7.75M12 14a4 4 0 100-8 4 4 0 000 8z"
          />
        </svg>
      ),
      title: 'Role-Based Access',
      description: 'Admin and user roles with different permissions for managing content.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-indigo-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7v10c0 1.1.9 2 2 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H6a2 2 0 00-2 2z"
          />
        </svg>
      ),
      title: 'Local Storage',
      description: 'All data saved locally in your browser — no server needed.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Navbar */}
      <PublicNavbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 px-4 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Space to Write, Share, and Inspire
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-indigo-100">
            WriteSpace is a simple, beautiful blogging platform where you can craft your
            thoughts, share stories, and connect with readers — all from your browser.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-indigo-700 shadow-lg transition-all hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center rounded-lg border-2 border-white px-8 py-3 text-base font-semibold text-white transition-all hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-gray-900">
            Why WriteSpace?
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-500">
            Everything you need to start writing and sharing — simple, fast, and free.
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-white p-8 shadow-md transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-indigo-50">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Preview */}
      <section className="bg-gray-100 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-gray-900">
            Latest Posts
          </h2>

          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {latestPosts.map((post) => (
                <Link
                  key={post.id}
                  to={isAuthenticated ? `/blog/${post.id}` : '/login'}
                  className="group block rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
                >
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {post.title || 'Untitled'}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-gray-500">
                    {excerpt(post.content || post.body || '')}
                  </p>
                  <time className="text-xs font-medium text-gray-400">
                    {formatDate(post.createdAt)}
                  </time>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-white px-6 py-16 text-center shadow-md">
              <p className="text-lg text-gray-500">
                No posts yet. Be the first to write!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-gray-900 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-tight">WriteSpace</span>
            <p className="mt-1 text-sm text-gray-400">
              © 2024 WriteSpace. All rights reserved.
            </p>
          </div>
          <nav className="flex gap-6" aria-label="Footer navigation">
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              About
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Terms
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
