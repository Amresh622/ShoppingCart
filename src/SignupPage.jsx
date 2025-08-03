import { useState } from 'react';

function SignupPage({ onSignupSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const signup = async () => {
    const res = await fetch('http://localhost:8080/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Signup successful! You can now log in.");
      onSignupSuccess(); // switch back to login page
    } else {
      alert(data.error || "Signup failed.");
    }
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" /><br />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" /><br />
      <button onClick={signup}>Register</button>
      <p>
        Already have an account? <button onClick={onSignupSuccess}>Login</button>
      </p>
    </div>
  );
}

export default SignupPage;
