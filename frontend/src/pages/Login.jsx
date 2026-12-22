import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import '../assets/Style.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();          // biar halaman tidak reload
    setError('');

    try {
      const res = await api.post('/auth/login', {
        username,
        password,
      });

      // simpan token
      localStorage.setItem('token', res.data.data.token);
      navigate('/feed');         // pindah ke halaman feed
    } catch (err) {
      setError('Username atau password salah');
    }
  };

  return (
    <div>
      <div className="top-bar">
        <h1>Facegram</h1>
      </div>

      <div className="l-wrap">
        <div className="l-main-article" style={{ maxWidth: '420px', margin: '0 auto' }}>
          <h2 className="page-title text-center">Login</h2>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="group">
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <label htmlFor="username">Username</label>
              <div className="bar"></div>
            </div>

            <div className="group">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
              <div className="bar"></div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Login
            </button>
          </form>

          <p className="text-center mt-2" style={{ fontSize: '0.9rem' }}>
            Belum punya akun? <Link to="/register">Daftar di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;