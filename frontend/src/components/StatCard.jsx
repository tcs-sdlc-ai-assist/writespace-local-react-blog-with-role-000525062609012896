import PropTypes from 'prop-types';

/**
 * StatCard — a reusable stat tile for the admin dashboard.
 *
 * @param {object} props
 * @param {string} props.title - Label for the stat (e.g. "Total Posts").
 * @param {number|string} props.value - The stat value to display.
 * @param {string} props.icon - Emoji icon to display.
 * @param {string} props.color - Tailwind background color class (e.g. "bg-indigo-500").
 */
function StatCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl bg-white shadow-md p-5 flex items-center gap-4 transition-shadow hover:shadow-lg dark:bg-neutral-800">
      <div
        className={`${color} flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-white`}
        aria-hidden="true"
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="truncate text-2xl font-bold text-gray-900 dark:text-gray-100">
          {value}
        </p>
        <p className="truncate text-sm text-gray-500 dark:text-gray-400">
          {title}
        </p>
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

export default StatCard;
