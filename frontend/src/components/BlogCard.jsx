import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';

/**
 * Border-top accent colors that cycle per card index.
 * @type {string[]}
 */
const borderColors = [
  'border-t-indigo-500',
  'border-t-purple-500',
  'border-t-pink-500',
  'border-t-blue-500',
  'border-t-teal-500',
  'border-t-orange-500',
];

/**
 * Pencil-edit inline SVG icon (24×24, currentColor).
 *
 * @returns {JSX.Element}
 */
function PencilIcon() {
  return (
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
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
    </svg>
  );
}

/**
 * BlogCard — a post preview card for the WriteSpace blog feed.
 *
 * @param {object} props
 * @param {object} props.post - The blog post object.
 * @param {string|number} props.post.id - Unique post identifier.
 * @param {string} props.post.title - Post title.
 * @param {string} props.post.content - Full post content (plain text).
 * @param {string} props.post.createdAt - ISO date string.
 * @param {string|number} props.post.authorId - Author's user id.
 * @param {string} props.post.authorName - Author's display name.
 * @param {object} props.session - Current user session.
 * @param {number} props.index - Position index for border-color cycling.
 */
function BlogCard({ post, session, index }) {
  const borderColor = borderColors[index % borderColors.length];

  const excerpt =
    post.content && post.content.length > 120
      ? `${post.content.slice(0, 120)}...`
      : post.content || '';

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString()
    : '';

  const canEdit =
    session &&
    (session.role === 'admin' ||
      String(session.userId) === String(post.authorId));

  return (
    <Link
      to={`/blog/${post.id}`}
      className={`block rounded-xl border-t-4 ${borderColor} bg-white shadow transition-shadow hover:shadow-lg dark:bg-neutral-800`}
      aria-label={`Read post: ${post.title}`}
    >
      <div className="p-5 flex flex-col gap-3">
        {/* Title */}
        <h3 className="truncate text-lg font-bold text-gray-900 dark:text-gray-100">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
          {excerpt}
        </p>

        {/* Footer: author + date + edit */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-100 dark:border-neutral-700">
          <div className="flex items-center gap-2 min-w-0">
            {getAvatar('user')}
            <span className="truncate text-sm font-medium text-gray-700 dark:text-gray-300">
              {post.authorName}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <time
              dateTime={post.createdAt}
              className="text-xs text-gray-400 dark:text-gray-500"
            >
              {formattedDate}
            </time>

            {canEdit && (
              <span
                className="text-gray-400 hover:text-indigo-500 transition-colors"
                title="Edit post"
              >
                <PencilIcon />
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    authorId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    authorName: PropTypes.string.isRequired,
  }).isRequired,
  session: PropTypes.shape({
    role: PropTypes.string,
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  index: PropTypes.number.isRequired,
};

BlogCard.defaultProps = {
  session: null,
};

export default BlogCard;
