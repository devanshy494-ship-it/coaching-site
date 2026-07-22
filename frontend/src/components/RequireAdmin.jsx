import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../lib/adminApi';

export default function RequireAdmin({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}
