import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import BlogCard from '../components/BlogCard';
import { getPosts, getSession } from '../utils/storage';

/**
 * Home — authenticated blog list page for WriteSpace.
 * Displays all posts sorted newest-first in a responsive grid,
 * or a friendly empty state when no posts exist.
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const allPosts = getPosts();
    const sorted = [...allPosts].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    setPosts(sorted);
    setSession(getSession());
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            All Blog Posts
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>

        <Link
          to="/write"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Post
        </Link>
      </div>

      {/* Post grid or empty state */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <BlogCard
              key={post.id}
              post={post}
              session={session}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="text-6xl mb-4" role="img" aria-label="Writing">
            ✍️
          </span>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No posts yet
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Start sharing your thoughts with the world.
          </p>
          <Link
            to="/write"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Write your first post
          </Link>
        </div>
      )}
    </div>
  );
}

export default Home;
