import "./Sidebar.css";
import { Link, useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

  };

  return (
    <div className="sidebar">

      <h2>RBAC System</h2>

      <ul>

        <li>
          <Link
            to="/dashboard"
            className="sidebar-link"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/profile"
            className="sidebar-link"
          >
            Profile
          </Link>
        </li>

        {/* Admin Only */}

        {user?.role_id === 1 && (

          <li>
            <Link
              to="/users"
              className="sidebar-link"
            >
              Users
            </Link>
          </li>

        )}

        <li
          onClick={handleLogout}
          className="logout-item"
        >
          Logout
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;