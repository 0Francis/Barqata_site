import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LoadingSpinner } from './ui/LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'ADMIN' | 'FARMER';
}

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
// Set this to false to restore normal authentication behavior
const DEMO_MODE = true;

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { user, isLoading } = useAuth();

  // TEMPORARY: Bypass all auth checks for investor demo
  if (DEMO_MODE) {
    return <>{children}</>;
  }

  // Original authentication logic - will be restored after backend fixes
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
export { ProtectedRoute };