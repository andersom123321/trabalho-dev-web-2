const express = require('express');
const postController = require('../controllers/postController');

const router = express.Router();

// POST /api/posts/createPost
router.post('/createPost', postController.createPost);

// POST /api/posts/updatePost
router.post('/updatePost', postController.updatePost);

// GET /api/posts/getPostById?id=<postId>&user_id=<userId>
router.get('/getPostById', postController.getPostById);

// GET /api/posts/getAllPosts?user_id=<userId>
router.get('/getAllPosts', postController.getAllPosts);

// GET /api/posts/getAllPostsByUserId?user_id=<id>
router.get('/getAllPostsByUserId', postController.getAllPostsByUserId);

// POST /api/posts/deletePost
router.post('/deletePost', postController.deletePost);

// GET /api/posts/getPostByTitle?title=<string>&user_id=<userId>
router.get('/getPostByTitle', postController.getPostByTitle);

// POST /api/posts/updatelikes
router.post('/updatelikes', postController.updateLikes);

module.exports = router;
