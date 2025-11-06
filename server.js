const express = require('express');
const path = require('path');
const morgan = require('morgan');


const blogRoutes = require('./routes/blogRoutes');
const imageRoutes = require('./routes/imageRoutes');
const requestLogger = require('./middlewares/logger');


const app = express();
const PORT = process.env.PORT || 3000;


// Inbuilt middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve uploads statically as well
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Request logger (bonus)
app.use(requestLogger);
// Optional: use morgan for concise logs
app.use(morgan('dev'));


// Routes
app.use('/blogs', blogRoutes);
app.use('/images', imageRoutes);


// 404
app.use((req, res) => {
res.status(404).json({ message: 'Route not found' });
});


app.listen(PORT, () => {
console.log(`Server started on http://localhost:${PORT}`);
});