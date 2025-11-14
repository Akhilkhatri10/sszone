import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";

const BlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  // If user clicked via <Link>, we already have blog data
  const passedBlog = location.state;

  useEffect(() => {
    if (passedBlog) {
      setBlog(passedBlog);
      setLoading(false);
      return;
    }

    const fetchBlog = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/blogs/${id}`
        );
        setBlog(res.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!blog) return <p className="text-center py-20">Blog not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-gray-700"
      >
        ← Back
      </button>

      {/* Blog Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        {blog.title}
      </h1>

      {/* Blog Info */}
      <p className="text-sm text-gray-500 mb-4">
        {new Date(blog.date).toLocaleDateString()} • {blog.author}
      </p>

      {/* Blog Image */}
      {blog.image && (
        <img
          src={`${import.meta.env.VITE_BACKEND_URL}/${blog.image}`}
          alt={blog.title}
          className="w-full rounded-lg mb-6 shadow-md"
        />
      )}

      {/* Blog Content */}
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      ></div>
    </div>
  );
};

export default BlogDetailPage;
