import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { AuthContext } from "../context/auth-context";

function ProtectedRoute({ allowedRoles, children }) {
  const { token, role, authLoading } = useContext(AuthContext);
  const location = useLocation();

  if (authLoading) {
    return <p className="page-state">Checking your account...</p>;
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={role === "staff" ? "/staff" : "/"} replace />;
  }

  return children;
}

export default ProtectedRoute;
