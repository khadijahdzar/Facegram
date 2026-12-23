import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '.../api/axios.js';
import '../assets/Style.css';

function Newsfeed() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    e.preventDeafult();
    setError('');

    try {
        const res = await api.Newsfeed('/auth/newsfeed', {
            posts,
        });

        localStorage.setItem('token', res.data.data.token);
        navigate('/feed');
    } catch (err) {
        setError(err.response?.data?.message || 'Gagal memuat berita');
    }
  };

  return (
    <div>
  <div className="top-bar">
    <h1>Facegram</h1>
    <div>
      <Link to="/newsfeed">Feed</Link>
      <Link to="/create-post">Create Post</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/following">Following</Link>
      <Link to="/login">Logout</Link>
    </div>
  </div>
  <div className="l-wrap">
    <div className="l-main-article">
      <h2 className="page-title">Newsfeed</h2>
      <p style={{ color: '#666', marginTop: '-8px', marginBottom: '20px' }}>Postingan dari akun yang Anda ikuti dan postingan Anda sendiri</p>

      //Example Post Card//
      <div className="post-card">
        <div className="post-header">
          <span className="post-author">@andi.pratama</span>
          <span className="post-time">2026-08-06 14:30</span>
        </div>
        <div className="post-caption">Coding session malam ini!</div>
        <img 
        className="post-image" src="https://via.placeholder.com/600x350?text=Post+Image" alt="post image"
        />
        <div className="post-actions">
          //Hanya tampil jika post milik user login//
          <button class="btn btn-danger btn-sm">Delete</button>
        </div>
      </div>

      <div className="post-card">
        <div className="post-header">
          <span className="post-author">@budi.santoso</span>
          <span className="post-time">2026-08-08 05:45</span>
        </div>
        <div className="post-caption">Olahraga pagi bikin semangat 💪</div>
        <img 
        className ="post-image" src="https://via.placeholder.com/600x350?text=Post+Image" alt="post image"
        />
      </div>

      <div className="post-card">
        <div className="post-header">
          <span className="post-author">@admin</span>
          <span className="post-time">2026-08-01 03:00</span>
        </div>
        <div className="post-caption">Selamat datang di Facegram!</div>
        <img 
        className="post-image" src="https://via.placeholder.com/600x350?text=Welcome" alt="post image"
        />
      </div>

      //Empty state example//
      <div className="alert alert-info">Belum ada postingan di feed Anda. Ikuti pengguna lain untuk melihat konten mereka.</div>
    </div>
  </div>
</div>

);

}

export default Newsfeed;