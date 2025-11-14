import './App.css'
import { Routes, Route } from "react-router-dom";
import BlogModalPage from './components/blogs/AdminBlogs'
import BlogDetailPage from './components/blogs/BlogDetailPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogModalPage />} />
      <Route path="/admin/blogdetail/:id" element={<BlogDetailPage />} />
    </Routes>
  )
}

export default App;
