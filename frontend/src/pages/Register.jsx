import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import '../assets/Style.css';

function Register() {
  const [username, setUsername] = useState('');
  const [fullname, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [privateAccount, setPrivateAccount] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak sama');
      return;
    }

    try {
      const res = await api.post('/v1/auth/register', {
        username,
        name: fullname,
        email,
        password,
        is_private: privateAccount,
      });

      localStorage.setItem('token', res.data.data.token);
      navigate('/newsfeed');
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal');
    }
  };

  return (
    <div>
      <div className="top-bar">
        <h1>Facegram</h1>
      </div>
      <div className="l-wrap">
        <div className="l-main-article" style={{ maxWidth: '480px', margin: '0 auto' }}>
          <h2 className="page-title text-center">Register</h2>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="group">
              <input
                id="username"
                type="text"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                maxLength="30"
              />
              <label htmlFor="username">Username</label>
              <div className="bar"></div>
            </div>
            <div className="group">
              <input
                id="name"
                type="text"
                name="name"
                value={fullname}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <label htmlFor="name">Full Name</label>
              <div className="bar"></div>
            </div>
            <div className="group">
              <input
                id="email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="email">Email</label>
              <div className="bar"></div>
            </div>
            <div className="group">
              <input
                id="password"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
              <div className="bar"></div>
            </div>
            <div className="group">
              <input
                id="password_confirmation"
                type="password"
                name="password_confirmation"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <label htmlFor="password_confirmation">Confirm Password</label>
              <div className="bar"></div>
            </div>
            <div className="group" style={{ marginBottom: '20px' }}>
              <label style={{ position: 'static', color: '#333', fontSize: '0.95rem' }}>
                <input
                  type="checkbox"
                  name="is_private"
                  checked={privateAccount}
                  onChange={(e) => setPrivateAccount(e.target.checked)}
                />{' '}
                Akun Private
              </label>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Register
            </button>
          </form>
          <p className="text-center mt-2" style={{ fontSize: '0.9rem' }}>
            Sudah punya akun? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;