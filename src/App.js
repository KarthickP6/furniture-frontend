import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
import Users from "./Users";
import OAuthSuccess from "./services/OAuthSuccess";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* OAuth Success Handler */}
        <Route
          path="/oauth-success"
          element={<OAuthSuccess setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Protected Routes */}
        {isLoggedIn ? (
          <>
            <Route
              path="/"
              element={<Dashboard setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route path="/users" element={<Users />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Auth setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;