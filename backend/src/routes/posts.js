const express = require('express');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const populatePost = {
  path: 'comments',
  populate: { path: 'author', select: 'username' }
};

router.get('/', authenticate, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username email')
      .populate(populatePost)
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:slug', authenticate, async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug })
      .populate('author', 'username email')
      .populate(populatePost);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { slug, title, description } = req.body;
    if (await Post.findOne({ slug })) {
      return res.status(400).json({ message: 'Slug already exists' });
    }
    const post = await Post.create({ slug, title, description, author: req.user.id });
    const populated = await post.populate('author', 'username email');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:slug/comments', authenticate, async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = await Comment.create({
      content: req.body.content,
      author: req.user.id,
      post: post._id
    });
    post.comments.push(comment._id);
    await post.save();

    const populated = await comment.populate('author', 'username');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
