require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Comment.deleteMany({});
  await Post.deleteMany({});
  await User.deleteMany({});
  console.log('Cleared existing data');

  const [p1, p2, p3] = await Promise.all([
    bcrypt.hash('password123', 12),
    bcrypt.hash('password456', 12),
    bcrypt.hash('admin123', 12)
  ]);

  const users = await User.insertMany([
    { username: 'john_doe',    email: 'john@example.com',  password: p1 },
    { username: 'jane_smith',  email: 'jane@example.com',  password: p2 },
    { username: 'admin',       email: 'admin@example.com', password: p3 }
  ]);
  console.log('Users seeded');

  const posts = await Post.insertMany([
    {
      slug: 'getting-started-with-reactjs',
      title: 'Getting Started with React.js',
      description: 'React.js là một thư viện JavaScript mạnh mẽ để xây dựng giao diện người dùng. Trong bài viết này, chúng ta sẽ khám phá các khái niệm cơ bản của React bao gồm components, state, và props. React sử dụng Virtual DOM để tối ưu hiệu suất render, giúp ứng dụng của bạn chạy nhanh và mượt mà hơn so với các phương pháp truyền thống.',
      author: users[0]._id
    },
    {
      slug: 'mongodb-best-practices',
      title: 'MongoDB Best Practices',
      description: 'MongoDB là một cơ sở dữ liệu NoSQL cung cấp hiệu suất cao, tính sẵn sàng cao và khả năng mở rộng dễ dàng. Trong hướng dẫn toàn diện này, chúng ta đề cập đến các chiến lược lập chỉ mục, các mẫu thiết kế schema và các kỹ thuật tối ưu hóa truy vấn mà mọi nhà phát triển MongoDB đều nên biết.',
      author: users[1]._id
    },
    {
      slug: 'nodejs-express-complete-guide',
      title: 'Complete Guide to Node.js and Express',
      description: 'Node.js cho phép bạn chạy JavaScript ở phía máy chủ, trong khi Express là một framework web Node.js tối giản và linh hoạt. Cùng nhau, chúng tạo thành sự kết hợp mạnh mẽ để xây dựng RESTful API và ứng dụng web hiện đại.',
      author: users[2]._id
    },
    {
      slug: 'jwt-authentication-deep-dive',
      title: 'JWT Authentication: Access & Refresh Tokens',
      description: 'JSON Web Tokens (JWT) cung cấp cách thức nhỏ gọn và độc lập để truyền thông tin giữa các bên một cách an toàn dưới dạng đối tượng JSON. Bài hướng dẫn này đề cập đến việc triển khai access token và refresh token để xác thực mạnh mẽ trong các ứng dụng web hiện đại.',
      author: users[0]._id
    }
  ]);
  console.log('Posts seeded');

  const comments = await Comment.insertMany([
    { content: 'Bài viết rất hay! Giúp ích rất nhiều cho người mới học React.',        author: users[1]._id, post: posts[0]._id },
    { content: 'Mình đã dùng React 2 năm rồi nhưng vẫn học được nhiều điều mới!',      author: users[2]._id, post: posts[0]._id },
    { content: 'Phần về indexing rất sâu sắc, cảm ơn tác giả!',                       author: users[0]._id, post: posts[1]._id },
    { content: 'Bạn có thể thêm ví dụ về aggregation pipeline không?',                 author: users[2]._id, post: posts[1]._id },
    { content: 'Node.js thay đổi cách mình nghĩ về phát triển web. Bài viết xuất sắc!', author: users[1]._id, post: posts[2]._id },
    { content: 'JWT tốt hơn nhiều so với session-based auth. Cảm ơn tutorial!',        author: users[1]._id, post: posts[3]._id },
    { content: 'Phần triển khai refresh token rất sạch và rõ ràng. Đã bookmark!',      author: users[2]._id, post: posts[3]._id }
  ]);

  await Post.findByIdAndUpdate(posts[0]._id, { comments: [comments[0]._id, comments[1]._id] });
  await Post.findByIdAndUpdate(posts[1]._id, { comments: [comments[2]._id, comments[3]._id] });
  await Post.findByIdAndUpdate(posts[2]._id, { comments: [comments[4]._id] });
  await Post.findByIdAndUpdate(posts[3]._id, { comments: [comments[5]._id, comments[6]._id] });
  console.log('Comments seeded');

  console.log('\n========== SEED COMPLETE ==========');
  console.log('Test accounts:');
  console.log('  username: john_doe   | password: password123');
  console.log('  username: jane_smith | password: password456');
  console.log('  username: admin      | password: admin123');
  console.log('====================================\n');

  await mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
