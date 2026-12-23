import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import '../assets/style.css';

function CreatePost() {
    const [caption, setCaption] = useState('');
    const [image, setImage] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!image) {
            setError('Pilih gambar terlebih dahulu.');
            return;
        }

        try {
            const formData = new FormData();
            if (caption) formData.append('caption', caption);
            formData.append('image', image);
            await api.post('/v1/posts', formData);
            navigate('/newsfeed');
        } catch (err) {
            setError(err.response?.data?.message || 'Gagal membuat postingan');
        }
    };

    return (
        <div>
        <div className="top-bar">
    <h1>Facegram</h1>
    <div>
      <Link to="/newsfeed">Feed</Link>
      <Link to="/createpost">Create Post</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/following">Following</Link>
      <Link to="/login">Logout</Link>
    </div>
  </div>
  <div className="l-wrap">
    <div className="l-main-article" style={{maxWidth: '560px',}}>
      <h2 className="page-title">Create Post</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="group">
          <textarea id="caption" name="caption" rows="3" value={caption} onChange={(e) => setCaption(e.target.value)}></textarea>
          <label htmlFor="caption">Caption (optional)</label>
          <div className="bar"></div>
        </div>
        <div className="group">
          <input 
          id="image" 
          type="file" 
          name="image" 
          accept="image/jpeg,image/png,image/webp,image/jpg" 
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          required style={{paddingTop:'18px',}}
          />
          <label htmlFor="image" style={{top:'-12px', fontSize:'12px', color:'#4052b3',}}>Image (jpg/png/webp, max 2MB)</label>
          <div className="bar"></div>
        </div>
        <div className="flex gap-1">
          <button type="submit" className="btn btn-primary">Post</button>
          <Link to="/newsfeed" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  </div>
</div>

    );
}

export default CreatePost;