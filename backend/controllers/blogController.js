const Blog = require('../models/blogmodel');
const path = require("path");
const fs = require("fs"); // you also need fs for delete

// Create Blog
exports.createBlog = async (req, res) => {
    try {
        const { title, date, author, tags, content, } = req.body;

        const imagePath = req.file ? `uploads/${req.file.filename}` : null;

        const blog = new Blog({
            title,
            date,
            author,
            tags: tags.split(',').map(tag => tag.trim()),
            content,
            //   image: req.file ? req.file.path : null,
            image: imagePath,

        });
        await blog.save();
        res.status(201).json({ message: 'Blog uploaded successfully', blog });
    } catch (error) {
        console.error('Error saving blog:', error);
        res.status(500).json({ message: 'Failed to upload blog', error: error.message });
    }
};

// Get All Blogs
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json(blogs);
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({ message: 'Failed to fetch blogs', error: error.message });
    }
};


//Get Blog By ID
exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json(blog);
    } catch (error) {
        console.error("Error fetching blog:", error);
        res.status(500).json({ message: "Failed to fetch blog", error: error.message });
    }
};


// Update Blog
exports.updateBlog = async (req, res) => {
    try {
        const { id } = req.params;

        const blog = await Blog.findById(id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });

        // If new image uploaded, delete old image
        if (req.file && blog.image) {
            const oldPath = path.join(__dirname, "..", blog.image);
            fs.unlink(oldPath, (err) => {
                if (err && err.code !== "ENOENT") console.log("Delete old image failed", err);
            });
        }

        const updated = await Blog.findByIdAndUpdate(
            id,
            {
                ...req.body,
                ...(req.file && { image: "uploads/" + req.file.filename }),
            },
            { new: true }
        );

        res.status(200).json({ message: "Blog updated successfully", blog: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update blog" });
    }
};


// Delete Blog
// exports.deleteBlog = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const deletedBlog = await Blog.findByIdAndDelete(id);

//     if (!deletedBlog) {
//       return res.status(404).json({ message: 'Blog not found' });
//     }

//     res.status(200).json({ message: 'Blog deleted successfully' });
//   } catch (error) {
//     console.error('Error deleting blog:', error);
//     res.status(500).json({ message: 'Failed to delete blog', error: error.message });
//   }
// };
exports.deleteBlog = async (req, res) => {
    try {
        await Blog.findOneAndDelete({ _id: req.params.id });
        res.status(200).json({ message: "Blog and image deleted successfully" });
    } catch (error) {
        console.error("Error deleting blog:", error);
        res.status(500).json({ message: "Failed to delete blog", error: error.message });
    }
};

