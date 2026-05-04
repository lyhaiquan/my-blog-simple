import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function AddPost() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    register, handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ defaultValues: { authorName: user?.username || '' } });

  const onSubmit = async ({ slug, title, description }) => {
    try {
      const res = await api.post('/posts', { slug, title, description });
      navigate(`/posts/${res.data.slug}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Không thể tạo bài viết');
    }
  };

  return (
    <div className="page form-page">
      <h1>Tạo bài viết mới</h1>

      <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Tên tác giả</label>
          <input
            {...register('authorName')}
            readOnly
            className="input-readonly"
          />
          <small>Tác giả là tài khoản đang đăng nhập</small>
        </div>

        <div className="form-group">
          <label>Slug <span className="required">*</span></label>
          <input
            {...register('slug', {
              required: 'Slug là bắt buộc',
              pattern: {
                value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message: 'Slug chỉ dùng chữ thường, số và dấu gạch ngang (vd: my-post-title)'
              }
            })}
            placeholder="my-post-title"
          />
          {errors.slug && <span className="error-msg">{errors.slug.message}</span>}
        </div>

        <div className="form-group">
          <label>Tiêu đề <span className="required">*</span></label>
          <input
            {...register('title', {
              required: 'Tiêu đề là bắt buộc',
              minLength: { value: 3, message: 'Tiêu đề tối thiểu 3 ký tự' }
            })}
            placeholder="Tiêu đề bài viết"
          />
          {errors.title && <span className="error-msg">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label>Nội dung <span className="required">*</span></label>
          <textarea
            {...register('description', {
              required: 'Nội dung là bắt buộc',
              minLength: { value: 20, message: 'Nội dung tối thiểu 20 ký tự' }
            })}
            placeholder="Viết nội dung bài viết của bạn..."
            rows={10}
          />
          {errors.description && <span className="error-msg">{errors.description.message}</span>}
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/posts')} className="btn btn-secondary">
            Hủy
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? 'Đang đăng...' : 'Đăng bài'}
          </button>
        </div>
      </form>
    </div>
  );
}
