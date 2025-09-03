const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');
const Topic = require('../models/Topic');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Toggle problem completion status
router.post('/toggle', authMiddleware, async (req, res) => {
  try {
    const { problemId } = req.body;

    if (!problemId) {
      return res.status(400).json({ message: 'Problem ID is required' });
    }

    // Validate if problemId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(problemId)) {
      return res.status(400).json({ message: 'Invalid problem ID format' });
    }

    // Find the user
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if problem exists in any topic
    const problemExists = await Topic.findOne({
      'problems._id': problemId
    });

    if (!problemExists) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    // Toggle completion status
    const problemObjectId = new mongoose.Types.ObjectId(problemId);
    const isCompleted = user.completedProblems.some(id => id.equals(problemObjectId));

    if (isCompleted) {
      // Remove from completed problems
      user.completedProblems = user.completedProblems.filter(id => !id.equals(problemObjectId));
    } else {
      // Add to completed problems
      user.completedProblems.push(problemObjectId);
    }

    await user.save();

    res.json({
      message: isCompleted ? 'Problem marked as incomplete' : 'Problem marked as complete',
      completedProblems: user.completedProblems,
      isCompleted: !isCompleted
    });
  } catch (error) {
    console.error('Error toggling progress:', error);
    res.status(500).json({ message: 'Error updating progress' });
  }
});

module.exports = router;