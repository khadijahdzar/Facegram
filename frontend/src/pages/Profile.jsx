import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios.js';
import '../assets/Style.css';

function Profile() {
    const [username, SetUsername] = useState('');
    const [followers, SetFollowers] =useState('');
    const [following, SetFollowing] = useState('');
    const [posts, SetPosts] = useState('');

    const handleSubmit =async (e) => {
        e.preventDeafult();
        setError('');

        try {
            const res = await api.post('/auth/profile', {
                username,
                followers,
                following,
                posts,
            });

            localStorage.setItem('token', res.data.data.token);
            Navigate('/feed');
        } catch (err) {
            setError('Username atau password salah');
        }
    };
}

