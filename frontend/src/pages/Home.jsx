import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home-page">
      <div className="hero">
        <h1>Chào mừng đến với MyBlog</h1>
        <p className="hero-subtitle">Nơi chia sẻ ý tưởng, câu chuyện và kiến thức lập trình</p>
        <div className="hero-actions">
          <Link to="/posts" className="btn btn-primary">Xem bài viết</Link>
          <Link to="/register" className="btn btn-outline">Tham gia ngay</Link>
        </div>
      </div>

      <div className="home-content">
        <section className="intro-section">
          <h2>Về trang blog này</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit
            voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab
            illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </section>

        <section className="features-section">
          <h2>Bạn sẽ tìm thấy gì ở đây</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Công nghệ</h3>
              <p>Khám phá sâu về phát triển web hiện đại, frameworks và best practices.</p>
            </div>
            <div className="feature-card">
              <h3>Hướng dẫn</h3>
              <p>Các hướng dẫn từng bước giúp bạn học và phát triển kỹ năng lập trình.</p>
            </div>
            <div className="feature-card">
              <h3>Cộng đồng</h3>
              <p>Tham gia thảo luận và chia sẻ ý kiến trong phần bình luận.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>Bắt đầu ngay</h2>
          <p>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
            consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro
            quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.
          </p>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
            voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint
            occaecati cupiditate non provident.
          </p>
        </section>
      </div>
    </div>
  );
}
