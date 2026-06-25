import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, deletePost, getSession } from '../utils/storage';
import { getAvatar } from '../components/Avatar';

/**
 * Format a date string or timestamp into a human-readable date.
 * @param {string|number} raw - ISO string or timestamp.
 * @returns {string} Formatted date string.
 */
function formatDate(raw) {
  if (!raw) return '';
  try {
    return new Date(raw).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return String(raw);
  }
}

/**
 * ReadBlog — full blog reading view for WriteSpace.
 * Displays a single post by id with title, author info, content,
 * and conditional edit/delete actions.
 */
export default function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const session = getSession();
  const posts = getPosts();
  const post = posts.find((p) => String(p.id) === String(id));

  /* ── Post not found ── */
  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Post not found</h2>
        <p className="text-gray-500 mb-6">
          The blog post you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/blogs"
          className="inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white font-medium hover:bg-indigo-700 transition-colors"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  /* ── Permission check ── */
  const canModify =
    session &&
    (session.role === 'admin' || session.userId === post.authorId);

  /**
   * Handle post deletion with a confirmation dialog.
   */
  function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?',
    );
    if (confirmed) {
      deletePost(post.id);
      navigate('/blogs');
    }
  }

  /* Determine avatar role: use 'admin' when the author id is 'admin', else 'user' */
  const avatarRole = post.authorId === 'admin' ? 'admin' : 'user';

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        to="/blogs"
        className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-medium mb-6 transition-colors"
      >
        <span aria-hidden="true">&larr;</span> Back to Blogs
      </Link>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

      {/* Author line */}
      <div className="flex items-center gap-3 mb-8">
        {getAvatar(avatarRole)}
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-800">
            {post.authorName || 'Unknown Author'}
          </span>
          {post.date && (
            <span className="text-xs text-gray-500">{formatDate(post.date)}</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap mb-10">
        {post.content}
      </div>

      {/* Action buttons */}
      {canModify && (
        <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
          <Link
            to={`/edit/${post.id}`}
            className="inline-block rounded-lg bg-indigo-600 px-5 py-2 text-white font-medium hover:bg-indigo-700 transition-colors"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="inline-block rounded-lg bg-red-600 px-5 py-2 text-white font-medium hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
