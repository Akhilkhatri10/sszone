import './App.css'
import { Routes, Route } from "react-router-dom";
import BlogModalPage from './components/blogs/AdminBlogs'

function App() {
  return (
    <Routes>
      <Route path="/" element={<BlogModalPage />} />
    </Routes>
  )
}

export default App;
