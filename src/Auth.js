import React, { useState } from "react";
import "./Auth.css";
import axios from "axios";

function Auth({ setIsLoggedIn }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const API = "http://localhost:8080";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (isLogin) {
        // 🔐 LOGIN
        const response = await axios.post(`${API}/auth/login`, {
          email,
          password,
        });

        localStorage.setItem("token", response.data);
        localStorage.setItem("loggedInUser", email);

        alert("Login Successful");
        setIsLoggedIn(true);

      } else {
        // 📝 SIGNUP
        await axios.post(`${API}/auth/signup`, {
          email,
          password,
        });

        alert("Signup Successful! Please Login.");
        setIsLogin(true);
      }
    } catch (error) {
      alert("Something went wrong");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API}/oauth2/authorization/google`;
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        {/* 🔥 Google OAuth Button */}
        <button
          onClick={handleGoogleLogin}
          style={{
            marginTop: "10px",
            background: "#4285F4",
            color: "white",
          }}
        >
          Continue with Google
        </button>

        <p onClick={() => setIsLogin(!isLogin)} className="toggle">
          {isLogin
            ? "Don't have an account? Signup"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default Auth;