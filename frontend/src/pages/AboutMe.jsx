import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function AboutMe() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/me')
      .then(res => { setData(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div className="page about-page">
      <div className="about-card">
        <h1>{user?.username}</h1>
        <p className="about-email">{user?.email}</p>

        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-number">{data?.postCount ?? 0}</span>
            <span className="stat-label">Bài viết đã đăng</span>
          </div>
        </div>

        <div className="about-bio">
          <h3>Giới thiệu</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
          <p>
            Tôi là một lập trình viên đam mê công nghệ và thích chia sẻ kiến thức với cộng đồng.
            Trên blog này, tôi viết về React, Node.js, MongoDB và nhiều chủ đề khác.
          </p>
        </div>
      </div>
    </div>
  );
}
