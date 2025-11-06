module.exports = function validateBlog(req, res, next) {
// For multipart/form-data, multer will populate req.body
const { title, content } = req.body || {};
// For PUT, allow partial updates, but if it's a create request, both required.
const isCreate = req.method === 'POST' && req.path.endsWith('/create');


if (isCreate) {
if (!title || !content) {
// If multer was used and no fields, req.body might be empty strings — check accordingly
return res.status(400).json({ message: 'title and content are required' });
}
} else {
// For update allow at least one of the fields to be present (or an image)
if (!title && !content && !req.file) {
return res.status(400).json({ message: 'At least one of title, content or image must be provided' });
}
}


next();
};