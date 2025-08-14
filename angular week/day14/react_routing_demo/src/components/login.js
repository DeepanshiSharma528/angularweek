// src/components/Login.js
import React, { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    alert(`Logging in as ${username}`);
  };

  return (
    <div>
      <h2>🔐 Login Page</h2>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px' }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ marginBottom: '10px', padding: '8px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ marginBottom: '10px', padding: '8px' }}
        />
        <button onClick={handleLogin} style={{ padding: '8px', backgroundColor: '#0077cc', color: '#fff', border: 'none' }}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;