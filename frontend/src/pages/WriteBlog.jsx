import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { savePost, getPosts, getSession } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

/**
 * WriteBlog — create or edit a blog post.
 * CREATE mode when no `id` param; EDIT mode when `id` is present.
 */
export default function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({ title: '', content: '' });

  // Keep a ref to the existing post so we can spread it during edit-mode save.
  const existingPostRef = useRef(null);

  const isEditMode = Boolean(id);

  useEffect(() => {
    if (!id) return;

    const posts = getPosts();
    const post = posts.find((p) => p.id === id);

    if (!post) {
      navigate('/blogs');
      return;
    }

    // Ownership check — only the author or an admin may edit.
    if (session.role !== 'admin' && session.userId !== post.authorId) {
      navigate('/blogs');
      return;
    }

    existingPostRef.current = post;
    setTitle(post.title);
    setContent(post.content);
  }, [id, navigate, session.role, session.userId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = { title: '', content: '' };
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }

    setErrors(newErrors);

    if (newErrors.title || newErrors.content) {
      return;
    }

    let post;

    if (isEditMode && existingPostRef.current) {
      post = {
        ...existingPostRef.current,
        title: title.trim(),
        content: content.trim(),
      };
    } else {
      post = {
        id: uuidv4(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      };
    }

    savePost(post);
    navigate(`/blog/${post.id}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {isEditMode ? 'Edit Post' : 'Write New Post'}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Title field */}
        <div>
          <label
            htmlFor="post-title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title
          </label>
          <input
            id="post-title"
            type="text"
            required
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
            }}
            className={`w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your post title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </div>

        {/* Content field */}
        <div>
          <label
            htmlFor="post-content"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Content
          </label>
          <textarea
            id="post-content"
            rows={12}
            required
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content)
                setErrors((prev) => ({ ...prev, content: '' }));
            }}
            className={`w-full rounded-md border px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              errors.content ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Write your blog content here…"
          />
          {errors.content && (
            <p className="mt-1 text-sm text-red-600">{errors.content}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            {content.length} characters
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            {isEditMode ? 'Update' : 'Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}
