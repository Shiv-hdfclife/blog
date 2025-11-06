const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');


const blogController = require('../controllers/blogController');
const validateBlog = require('../middlewares/validateBlog');


// Multer setup
const storage = multer.diskStorage({
destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
filename: (req, file, cb) => {
const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
const ext = path.extname(file.originalname);
cb(null, `${unique}${ext}`);
}
});


const upload = multer({ storage });


// Create: multipart/form-data (image optional)
router.post('/create', upload.single('image'), validateBlog, blogController.create);


// Get all with optional search & pagination
router.get('/', blogController.list);


// Get one
router.get('/:id', blogController.getOne);


// Update: allow multipart/form-data for image replacement
router.put('/:id', upload.single('image'), validateBlog, blogController.update);


// Delete
router.delete('/:id', blogController.remove);


module.exports = router;