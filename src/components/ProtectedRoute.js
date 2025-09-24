import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ user, requiredRole, children }) => {
    if (!user || (requiredRole && user.role !== requiredRole)) {
        // Redirect them to the /login page, but save the current location they were
        // trying to go to.
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;