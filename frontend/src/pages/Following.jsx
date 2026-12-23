import { Link } from 'react-router-dom';
import '../assets/style.css';

function Following() {
    return (
        <div>
  <div className="top-bar">
    <h1>Facegram</h1>
    <div>
      <Link to="/Newsfeed">Feed</Link>
      <Link to="/CreatePost">Create Post</Link>
      <Link to="/Profile">Profile</Link>
      <Link to="/Following">Following</Link>
      <Link to="/Login">Logout</Link>
    </div>
  </div>
  <div className="l-wrap">
    <div className="l-main-article">
      <h2 className="page-title">Following</h2>
      <p style={{color:'#666', marginTop:'-8px', marginBottom:'20px',}}>Daftar pengguna yang Anda ikuti</p>

      <table className="table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>@budi.santoso</td>
            <td>Budi Santoso</td>
            <td><span className="badge badge-public">Accepted</span></td>
            <td><button className="btn btn-danger">Unfollow</button></td>
          </tr>
          <tr>
            <td>@siti.rahma</td>
            <td>Siti Rahma</td>
            <td><span className="badge badge-pending">Pending</span></td>
            <td><button className="btn btn-danger">Unfollow</button></td>
          </tr>
        </tbody>
      </table>

      <div className="alert alert-info">Anda belum mengikuti siapapun.</div>
    </div>
  </div>
</div>

    )};

    export default Following;