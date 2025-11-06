const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();


router.get('/:filename', (req, res) => {
const filename = req.params.filename;
const full = path.join(__dirname, '..', 'uploads', filename);
if (fs.existsSync(full)) {
return res.sendFile(full);
}
return res.status(404).json({ message: 'Image not found' });
});


module.exports = router;