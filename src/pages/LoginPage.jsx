import { useState } from 'react';

function LoginPage({ onLogin, onSwitchToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    if (!username || !password) {
      alert("Please fill in both fields");
      return;
    }

    try {
      const res = await fetch('http://localhost:8080/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        if (data.is_admin) {
          alert("✅ Logged in as Admin");
        } else {
          alert("✅ Logged in");
        }

        onLogin(data.token, data.is_admin);
      } else {
        alert(data.error || "Login failed");
      }
    } catch (err) {
      alert("Server error during login");
    }
  };

  return (
    <div>
      <h2>🔐 Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      /><br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br />
      <button onClick={login}>Login</button>
      <p>
        Don’t have an account? <button onClick={onSwitchToSignup}>Sign up</button>
      </p>
    </div>
  );
}

export default LoginPage;
