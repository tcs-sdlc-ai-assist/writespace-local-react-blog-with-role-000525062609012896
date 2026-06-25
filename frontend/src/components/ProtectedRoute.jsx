import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/storage';

/**
 * Route guard wrapper that redirects unauthenticated users to /login
 * and optionally enforces a required role.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - The protected content to render.
 * @param {string} [props.role] - Optional role required to access the route (e.g. 'admin').
 * @returns {React.ReactNode}
 */
function ProtectedRoute({ children, role }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (role && session.role !== role) {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};

ProtectedRoute.defaultProps = {
  role: undefined,
};

export default ProtectedRoute;
