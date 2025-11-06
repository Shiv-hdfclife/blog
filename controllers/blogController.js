const path = require('path');
const fs = require('fs');
const { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog } = require('../models/blogModel');


// Helper to delete a file if exists (used when replacing images or deleting blog)
function tryDeleteFile(filePath) {
    if (!filePath) return;
    const full = path.join(__dirname, '..', filePath);
    if (fs.existsSync(full)) {
        try { fs.unlinkSync(full); } catch (err) { console.error('unlink failed', err); }
    }
}


async function create(req, res) {
    try {
        // multer puts file info on req.file
        const imagePath = req.file ? path.join('uploads', req.file.filename) : null;
        const { title, content } = req.body;
        const blog = await createBlog({ title, content, image: imagePath });
        res.status(201).json(blog);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}


async function list(req, res) {
    try {
        let blogs = await getAllBlogs();


        // Search by title (bonus)
        if (req.query.search) {
            const q = req.query.search.toLowerCase();
            blogs = blogs.filter(b => b.title.toLowerCase().includes(q));
        }


        // Pagination (bonus)
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.max(1, parseInt(req.query.limit) || 10);
        const start = (page - 1) * limit;
        const paginated = blogs.slice(start, start + limit);


        res.json({ total: blogs.length, page, limit, data: paginated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}


async function getOne(req, res) {
    try {
        const id = Number(req.params.id);
        const blog = await getBlogById(id);
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        res.json(blog);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}


async function update(req, res) {
    try {
        const id = Number(req.params.id);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}