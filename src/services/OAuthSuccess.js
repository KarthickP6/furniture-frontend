import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function OAuthSuccess({ setIsLoggedIn }) {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const email = params.get("email");
    const name = params.get("name");

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("loggedInUser", email || "Google User");
      localStorage.setItem("userName", name || email);
      setIsLoggedIn(true);
      navigate("/");
    } else {
      navigate("/");
    }
  }, [navigate, setIsLoggedIn]);

  return <h2>Logging you in...</h2>;
}

export default OAuthSuccess;