const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { createPost, getFeed, likePost, commentPost, getPublicFeed, getPostById } = require('../controllers/postController');


// Public feed (no auth)
router.get('/public', getPublicFeed);

router.get('/', auth, getFeed);
router.post('/', auth, createPost);
router.post('/:id/like', auth, likePost);
router.post('/:id/comment', auth, commentPost);
router.get('/:id', getPostById);


module.exports = router;
