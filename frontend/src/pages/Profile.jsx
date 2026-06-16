import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "./Profile.css";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Sidebar />

      <div className="profile-container">

        <div className="profile-card">

          <div className="profile-header">

            <div className="avatar">
              {user.full_name?.charAt(0)}
            </div>

            <h2>{user.full_name}</h2>

            <span className="role-badge">
              {user.role_name}
            </span>

          </div>

          <div className="profile-info">

            <div className="info-box">
              <label>Email</label>
              <p>{user.email}</p>
            </div>

            <div className="info-box">
              <label>Role</label>
              <p>{user.role_name}</p>
            </div>

            <div className="info-box">
              <label>Created At</label>
              <p>{user.created_at}</p>
            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Profile;