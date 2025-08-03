import React from 'react'; //
import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ItemsPage from "./pages/ItemsPage";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isSignup, setIsSignup] = useState(false);

  if (!token) {
    return isSignup ? (
      <SignupPage onSwitchToLogin={() => setIsSignup(false)} />
    ) : (
      <LoginPage
        onLogin={(token, isAdmin) => {
          localStorage.setItem("token", token);
          localStorage.setItem("isAdmin", isAdmin);
          setToken(token);
        }}
        onSwitchToSignup={() => setIsSignup(true)}
      />
    );
  }

  return <ItemsPage token={token} />;
}

export default App;
