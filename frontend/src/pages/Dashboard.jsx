import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);

  const [stats,setStats]=useState({
totalUsers:0,
admins:0,
instructors:0,
students:0,
recentUsers:0
});

  useEffect(() => {

    const fetchStats = async () => {

      try {

        const token =
          localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStats(res.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchStats();

  }, []);

  

  return (

    <div className="dashboard-container">

      <Sidebar />

      <div className="main-content">

        
        <div className="welcome-card">

          <h1>
            Welcome {user?.full_name} 👋
          </h1>

          <p>

            {user?.role_id === 1 &&
              "Admin Panel"}

            {user?.role_id === 2 &&
              "Instructor Panel"}

            {user?.role_id === 3 &&
              "Student Panel"}

          </p>

        </div>

        <div className="stats-grid">

          <div className="stat-card">

            <h3>Total Users</h3>

            <p>{stats.totalUsers}</p>

          </div>

          <div className="stat-card">

            <h3>Admins</h3>

            <p>{stats.admins}</p>

          </div>

          <div className="stat-card">

            <h3>Instructors</h3>

            <p>{stats.instructors}</p>

          </div>

          <div className="stat-card">

            <h3>Students</h3>

            <p>{stats.students}</p>

          </div>
          <div className="stat-card">

<h3>Recent Users</h3>

<p>{stats.recentUsers}</p>

</div>

        </div>

        <div className="user-details-card">

          <h2>User Information</h2>

          <p>
            <strong>Name:</strong>{" "}
            {user?.full_name}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {user?.email}
          </p>

          <p>
            <strong>Role:</strong>{" "}

            {user?.role_id === 1 &&
              "Admin"}

            {user?.role_id === 2 &&
              "Instructor"}

            {user?.role_id === 3 &&
              "Student"}

          </p>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;