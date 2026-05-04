import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import api from '../api/axios';

export default function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async ({ username, email, password }) => {
    setServerError('');
    try {
      await api.post('/auth/register', { username, email, password });
      navigate('/login');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Đăng ký thất bại');
    }
  };

  return (
    <div className="page auth-page">
      <div className="auth-card">
        <h1>Tạo tài khoản</h1>
        <p className="auth-subtitle">Tham gia cộng đồng blog của chúng tôi</p>

        {serverError && <div className="alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Email <span className="required">*</span></label>
            <input
              type="email"
              {...register('email', {
                required: 'Vui lòng nhập email',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Email không hợp lệ' }
              })}
              placeholder="example@email.com"
            />
            {errors.email && <span className="error-msg">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label>Tên đăng nhập <span className="required">*</span></label>
            <input
              {...register('username', {
                required: 'Vui lòng nhập tên đăng nhập',
                minLength: { value: 3, message: 'Tối thiểu 3 ký tự' },
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: 'Chỉ dùng chữ cái, số và dấu gạch dưới'
                }
              })}
              placeholder="Chọn tên đăng nhập"
            />
            {errors.username && <span className="error-msg">{errors.username.message}</span>}
          </div>

          <div className="form-group">
            <label>Mật khẩu <span className="required">*</span></label>
            <input
              type="password"
              {...register('password', {
                required: 'Vui lòng nhập mật khẩu',
                minLength: { value: 6, message: 'Mật khẩu tối thiểu 6 ký tự' }
              })}
              placeholder="Tạo mật khẩu (tối thiểu 6 ký tự)"
            />
            {errors.password && <span className="error-msg">{errors.password.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
            {isSubmitting ? 'Đang tạo tài khoản...' : 'Đăng ký'}
          </button>
        </form>

        <p className="auth-footer">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
