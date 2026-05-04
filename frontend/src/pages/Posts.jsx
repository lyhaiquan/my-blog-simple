import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/posts')
      .then(res => { setPosts(res.data); setLoading(false); })
      .catch(() => { setError('Không thể tải bài viết.'); setLoading(false); });
  }, []);

  if (loading) return <div className="loading">Đang tải bài viết...</div>;
  if (error) return <div className="error-box">{error}</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Tất cả bài viết</h1>
        <Link to="/posts/new" className="btn btn-primary">+ Bài viết mới</Link>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có bài viết nào.</p>
          <Link to="/posts/new" className="btn btn-primary">Viết bài đầu tiên</Link>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map(post => (
            <article key={post._id} className="post-card">
              <div className="post-card-top">
                <span className="post-slug-badge">{post.slug}</span>
                <span className="post-date">{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
              </div>
              <h2 className="post-title">
                <Link to={`/posts/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="post-excerpt">
                {post.description.length > 140 ? post.description.slice(0, 140) + '...' : post.description}
              </p>
              <div className="post-card-footer">
                <span className="post-author">{post.author?.username}</span>
                <span className="post-comment-count">{post.comments?.length || 0} bình luận</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
