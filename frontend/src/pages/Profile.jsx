import { Link } from 'react-router-dom';
import '../assets/style.css';

function Profile() {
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
                <div className="l-main-article">
                    <h2 className="page-title">Profile</h2>
                    <div className="alert alert-info">Profil pengguna akan ditampilkan di sini.</div>
                </div>
            </div>
        </div>
    );
}

export default Profile;

