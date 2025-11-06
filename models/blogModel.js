const fs = require('fs').promises;
const path = require('path');


const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');


async function readDB() {
const raw = await fs.readFile(DB_PATH, 'utf8');
return JSON.parse(raw);
}


async function writeDB(data) {
await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}


async function getAllBlogs() {
const db = await readDB();
return db.blogs || [];
}


async function getBlogById(id) {
const blogs = await getAllBlogs();
return blogs.find(b => b.a=== id) || null;
}


async function createBlog({ title, content, image }) {
const db = await readDB();
const blogs = db.blogs || [];
const nextId = blogs.length ? Math.max(...blogs.map(b => b.id)) + 1 : 1;
const newBlog = { id: nextId, title, content, image: image || null };
blogs.push(newBlog);
db.blogs = blogs;
await writeDB(db);
return newBlog;
}


async function updateBlog(id, { title, content, image }) {
const db = await readDB();
const blogs = db.blogs || [];
const idx = blogs.findIndex(b => b.id === id);
if (idx === -1) return null;
blogs[idx] = {
...blogs[idx],
title: title ?? blogs[idx].title,
content: content ?? blogs[idx].content,
image: image !== undefined ? image : blogs[idx].image,
};
db.blogs = blogs;
await writeDB(db);
return blogs[idx];
}


async function deleteBlog(id) {
const db = await readDB();
const blogs = db.blogs || [];
const idx = blogs.findIndex(b => b.id === id);
if (idx === -1) return null;
const [removed] = blogs.splice(idx, 1);
db.blogs = blogs;
await writeDB(db);
return removed;
}


module.exports = {
getAllBlogs,
getBlogById,
createBlog,
updateBlog,
deleteBlog,
};