import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Posts from './pages/Posts';
import PostDetail from './pages/PostDetail';
import AddPost from './pages/AddPost';
import AboutMe from './pages/AboutMe';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts" element={<ProtectedRoute><Posts /></ProtectedRoute>} />
          <Route path="/posts/new" element={<ProtectedRoute><AddPost /></ProtectedRoute>} />
          <Route path="/posts/:slug" element={<ProtectedRoute><PostDetail /></ProtectedRoute>} />
          <Route path="/about" element={<ProtectedRoute><AboutMe /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}
