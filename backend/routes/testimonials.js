const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const { body, validationResult } = require('express-validator');

// GET /api/testimonials - Get all approved testimonials
router.get('/', async (req, res) => {
  try {
    const { rating, designation, page = 1, limit = 10 } = req.query;
    
    let query = { status: 'approved' };
    
    if (rating) {
      query.rating = parseInt(rating);
    }
    
    if (designation) {
      query.designation = new RegExp(designation, 'i');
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

// GET /api/testimonials/:id - Get single testimonial
router.get('/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }
    
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/testimonials - Create new testimonial
router.post('/', [
  body('fullName').notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('title').notEmpty().withMessage('Title is required'),
  body('feedback').notEmpty().withMessage('Feedback is required'),
  body('consent').isBoolean().custom((val) => val === true).withMessage('Consent is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const testimonial = new Testimonial(req.body);
    await testimonial.save();
    
    res.status(201).json({ message: 'Testimonial submitted successfully', testimonial });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


