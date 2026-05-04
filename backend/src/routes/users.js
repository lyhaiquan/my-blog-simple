const express = require('express');
const Post = require('../models/Post');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/me', authenticate, async (req, res) => {
  try {
    const postCount = await Post.countDocuments({ author: req.user.id });
    res.json({ id: req.user.id, username: req.user.username, postCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
