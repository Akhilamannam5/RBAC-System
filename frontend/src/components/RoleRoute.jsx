import { Navigate } from "react-router-dom";

function RoleRoute({ children, allowedRoles }) {

  const user =
    JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (
    !allowedRoles.includes(user.role_id)
  ) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default RoleRoute;