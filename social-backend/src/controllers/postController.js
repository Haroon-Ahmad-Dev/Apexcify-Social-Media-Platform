const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');

exports.createPost = async (req, res) => {
  try {
    const { content, media } = req.body;
    const post = await Post.create({ author: req.user.id, content, media });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFeed = async (req, res) => {
  try {
    // simple feed: latest posts from everyone (or filter by following)
    const posts = await Post.find().sort({ createdAt: -1 }).limit(50).populate('author', 'username name').populate({
      path: 'comments',
      populate: { path: 'author', select: 'username name' }
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.likes.includes(req.user.id)) {
      // unlike
      post.likes = post.likes.filter(u => !u.equals(req.user.id));
    } else {
      post.likes.push(req.user.id);
    }
    await post.save();
    res.json({ likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.commentPost = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = await Comment.create({ post: post._id, author: req.user.id, text });
    post.comments.push(comment._id);
    await post.save();
    const populated = await comment.populate('author', 'username name');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// public feed (no auth required)
exports.getPublicFeed = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .populate('author', 'username name avatarUrl')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'username name' }
      });
    res.json(posts);
  } catch (err) {
    console.error('getPublicFeed error:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username name avatarUrl')
      .populate({
        path: 'comments',
        populate: { path: 'author', select: 'username name' }
      });
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
