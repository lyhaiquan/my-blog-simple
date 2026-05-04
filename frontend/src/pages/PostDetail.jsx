import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../api/axios';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    api.get(`/posts/${slug}`)
      .then(res => { setPost(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  const onSubmitComment = async (data) => {
    setSubmitting(true);
    try {
      const res = await api.post(`/posts/${slug}/comments`, data);
      setPost(prev => ({ ...prev, comments: [...prev.comments, res.data] }));
      reset();
    } catch (err) {
      alert(err.response?.data?.message || 'Không thể gửi bình luận');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Đang tải bài viết...</div>;
  if (!post) return (
    <div className="error-box">
      Bài viết không tồn tại. <Link to="/posts">Quay lại</Link>
    </div>
  );

  return (
    <div className="page post-detail-page">
      <Link to="/posts" className="back-link">← Quay lại danh sách</Link>

      <header className="post-detail-header">
        <span className="post-slug-badge">{post.slug}</span>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span><strong>{post.author?.username}</strong></span>
          <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
        </div>
      </header>

      <div className="post-body">
        <p>{post.description}</p>
      </div>

      <section className="comments-section">
        <h3>Bình luận ({post.comments?.length || 0})</h3>

        {post.comments?.length === 0 && (
          <p className="empty-comments">Chưa có bình luận. Hãy là người đầu tiên!</p>
        )}

        <div className="comments-list">
          {post.comments?.map(comment => (
            <div key={comment._id} className="comment-card">
              <div className="comment-header">
                <span className="comment-author">{comment.author?.username}</span>
                <span className="comment-date">
                  {new Date(comment.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>
              <p className="comment-content">{comment.content}</p>
            </div>
          ))}
        </div>

        <div className="add-comment-box">
          <h4>Thêm bình luận</h4>
          <form onSubmit={handleSubmit(onSubmitComment)}>
            <textarea
              {...register('content', { required: 'Bình luận không được để trống' })}
              placeholder="Viết bình luận của bạn..."
              rows={4}
            />
            {errors.content && <span className="error-msg">{errors.content.message}</span>}
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Đang gửi...' : 'Gửi bình luận'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
