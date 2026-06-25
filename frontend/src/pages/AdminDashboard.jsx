import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import { getPosts, getUsers, deletePost, getSession } from '../utils/storage';

/**
 * AdminDashboard — main dashboard page for WriteSpace admins.
 * Shows stats, quick-action links, and a recent-posts table.
 */
function AdminDashboard() {
  const navigate = useNavigate();
  const session = getSession();

  const [posts, setPosts] = useState(() => getPosts());
  const users = getUsers();

  /* ---- redirect if not logged in ---- */
  if (!session) {
    navigate('/login', { replace: true });
    return null;
  }

  /* ---- derived stats ---- */
  const totalPosts = posts.length;
  const totalUsers = users.length + 1; // +1 for hard-coded admin
  const adminCount = users.filter((u) => u.role === 'admin').length + 1;
  const userCount = users.filter((u) => u.role === 'user').length;

  /* ---- recent posts (5 most recent by createdAt desc) ---- */
  const recentPosts = [...posts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  /**
   * Delete a post after user confirmation.
   * @param {string|number} id - Post id to remove.
   */
  function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    deletePost(id);
    setPosts(getPosts());
  }

  /**
   * Format an ISO date string to a readable locale date.
   * @param {string} dateStr - ISO date string.
   * @returns {string} Formatted date.
   */
  function formatDate(dateStr) {
    if (!dateStr) return '—';
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '—';
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* ---- Gradient banner ---- */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-8">
        <h1 className="text-3xl font-bold">
          Welcome back, {session.displayName}!
        </h1>
        <p className="mt-2 text-indigo-100">Here is your dashboard overview</p>
      </div>

      {/* ---- Stat cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Posts" icon="📝" value={totalPosts} color="bg-blue-500" />
        <StatCard title="Total Users" icon="👥" value={totalUsers} color="bg-green-500" />
        <StatCard title="Admins" icon="👑" value={adminCount} color="bg-violet-500" />
        <StatCard title="Users" icon="📖" value={userCount} color="bg-indigo-500" />
      </div>

      {/* ---- Quick actions ---- */}
      <div className="flex flex-wrap gap-4">
        <Link
          to="/write"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          ✏️ Write New Post
        </Link>
        <Link
          to="/users"
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          👥 Manage Users
        </Link>
      </div>

      {/* ---- Recent posts ---- */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Recent Posts
        </h2>

        {recentPosts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No posts yet</p>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow dark:bg-neutral-800">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-gray-200 dark:border-neutral-700">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">
                    Title
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">
                    Author
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">
                    Date
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-neutral-700">
                {recentPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-gray-100 truncate max-w-xs">
                      {post.title}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                      {post.author || '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {formatDate(post.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/edit/${post.id}`}
                          className="rounded-md bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-300 dark:hover:bg-indigo-800"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          className="rounded-md bg-red-100 px-3 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-200 dark:bg-red-900 dark:text-red-300 dark:hover:bg-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminDashboard;
