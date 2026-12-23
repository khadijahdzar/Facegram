import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import '../assets/style.css';

function NewsFeed() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login', { replace: true });
      return;
    }

    const fetchFeed = async () => {
      setLoading(true);
      setError('');

      try {
        const [postsResponse, userResponse] = await Promise.all([
          api.get('/v1/posts'),
          api.get('/user'),
        ]);
        setPosts(postsResponse.data.data || []);
        setCurrentUser(userResponse.data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          navigate('/login', { replace: true });
          return;
        }
        setError(err.response?.data?.message || 'Gagal memuat newsfeed');
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, [navigate]);

  const handleDelete = async (postId) => {
    if (!window.confirm('Hapus postingan ini?')) return;

    try {
      await api.delete(`/v1/posts/${postId}`);
      setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId));
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus postingan');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  };

  const getImageUrl = (post) => {
    if (!post.image_path) return null;
    if (/^https?:\/\//i.test(post.image_path)) return post.image_path;
    const apiOrigin = api.defaults.baseURL.replace(/\/api\/?$/, '');
    return `${apiOrigin}/storage/${post.image_path}`;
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
          <button type="button" className="btn btn-outline" onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="l-wrap">
        <div className="l-main-article">
          <h2 className="page-title">Newsfeed</h2>
          <p style={{ color: '#666', marginTop: '-8px', marginBottom: '20px' }}>
            Postingan dari akun yang Anda ikuti dan postingan Anda sendiri
          </p>

          {loading && <div className="alert alert-info">Memuat postingan...</div>}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && posts.length === 0 && (
            <div className="alert alert-info">
              Belum ada postingan di feed Anda. Ikuti pengguna lain untuk melihat konten mereka.
            </div>
          )}

          {!loading && posts.map((post) => {
            const imageUrl = getImageUrl(post);
            return (
              <article className="post-card" key={post.id}>
                <div className="post-header">
                  <span className="post-author">@{post.user?.username || post.user?.name || 'pengguna'}</span>
                  <span className="post-time">
                    {post.created_at ? new Date(post.created_at).toLocaleString('id-ID') : ''}
                  </span>
                </div>
                {post.caption && <div className="post-caption">{post.caption}</div>}
                {imageUrl && (
                  <img className="post-image" src={imageUrl} alt={post.caption || 'Post image'} />
                )}
                {currentUser?.id === post.user_id && (
                  <div className="post-actions">
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default NewsFeed;