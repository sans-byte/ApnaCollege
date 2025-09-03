const express = require('express');
const Topic = require('../models/Topic');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all topics and problems (protected route)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const topics = await Topic.find().sort({ createdAt: 1 });
    
    res.json({
      topics,
      userCompletedProblems: req.user.completedProblems
    });
  } catch (error) {
    console.error('Error fetching sheet data:', error);
    res.status(500).json({ message: 'Error fetching sheet data' });
  }
});

module.exports = router;