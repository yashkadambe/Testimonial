const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');

// Simple admin authentication middleware
const adminAuth = (req, res, next) => {
  const { email, password } = req.body;
  
  if (email === 'admin@demo.com' && password === 'admin123') {
    req.admin = { email: 'admin@demo.com' };
    next();
  } else {
    res.status(401).json({ message: 'Invalid admin credentials' });
  }
};

// POST /api/admin/login - Admin login
router.post('/login', adminAuth, (req, res) => {
  res.json({ message: 'Login successful', admin: req.admin });
});

// GET /api/admin/testimonials - Get all testimonials for admin
router.get('/testimonials', async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (status) {
      query.status = status;
    }
    
    const testimonials = await Testimonial.find(query)
      .sort({ submittedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Testimonial.countDocuments(query);
    
    res.json({
      testimonials,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /api/admin/testimonials/:id/approve - Approve testimonial
router.put('/testimonials/:id/approve', async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'approved',
        reviewedAt: new Date(),
        reviewedBy: 'admin@demo.com'
      },
      { new: true }
    );
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    
    res.json({ message: 'Testimonial approved successfully', testimonial });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /api/admin/testimonials/:id/reject - Reject testimonial
router.put('/testimonials/:id/reject', async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'rejected',
        reviewedAt: new Date(),
        reviewedBy: 'admin@demo.com'
      },
      { new: true }
    );
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    
    res.json({ message: 'Testimonial rejected successfully', testimonial });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE /api/admin/testimonials/:id - Delete testimonial
router.delete('/testimonials/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


