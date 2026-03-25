const express = require('express');
const router = express.Router();
const Action = require('../models/Action');

// Middleware to verify user (simplified - in production use JWT)
const verifyUser = (req, res, next) => {
  const userId = req.headers['user-id'];
  
  if (!userId || userId === 'undefined') {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized - Valid User ID required'
    });
  }
  
  req.userId = userId;
  next();
};

// GET /api/actions - Get all actions (optionally filtered by user)
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    let query = {};
    
    if (userId && userId !== 'undefined') {
      query.userId = userId;
    }
    
    const actions = await Action.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: actions.length,
      data: actions
    });
  } catch (error) {
    console.error('Get actions error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// POST /api/actions - Create new action
router.post('/', verifyUser, async (req, res) => {
  try {
    const { title, description, category, impact } = req.body;
    
    const action = new Action({
      userId: req.userId,
      title,
      description,
      category,
      impact: impact || 'medium'
    });
    
    await action.save();
    
    res.status(201).json({
      success: true,
      message: 'Action created successfully',
      data: action
    });
  } catch (error) {
    console.error('Create action error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// PUT /api/actions/:id - Update action
router.put('/:id', verifyUser, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const action = await Action.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );
    
    if (!action) {
      return res.status(404).json({
        success: false,
        message: 'Action not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Action updated successfully',
      data: action
    });
  } catch (error) {
    console.error('Update action error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// DELETE /api/actions/:id - Delete action
router.delete('/:id', verifyUser, async (req, res) => {
  try {
    const { id } = req.params;
    
    const action = await Action.findByIdAndDelete(id);
    
    if (!action) {
      return res.status(404).json({
        success: false,
        message: 'Action not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Action deleted successfully'
    });
  } catch (error) {
    console.error('Delete action error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;
