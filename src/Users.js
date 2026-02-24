import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API = "http://localhost:8080";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${API}/auth/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="users-container">
      <h1>📊 All Logged-In Users</h1>

      {users.length === 0 ? (
        <p className="no-users">No users found</p>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              {user.picture && (
                <img src={user.picture} alt={user.name} className="user-avatar" />
              )}
              <div className="user-info">
                <h3>{user.name || user.email}</h3>
                <p className="email">{user.email}</p>
                <p className="provider">
                  🔐 Provider: <strong>{user.provider}</strong>
                </p>
                <div className="timestamps">
                  <small>
                    📅 Joined: {new Date(user.createdAt).toLocaleDateString()}
                  </small>
                  <small>
                    ✅ Last Login: {new Date(user.lastLogin).toLocaleString()}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;

