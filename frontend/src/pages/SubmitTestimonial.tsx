import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { testimonialAPI, TestimonialFormData } from '../services/api';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';

const SubmitTestimonial: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<TestimonialFormData>({
    fullName: '',
    email: '',
    designation: '',
    companyName: '',
    profilePicture: '',
    rating: 0,
    title: '',
    feedback: '',
    image: '',
    consent: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { number: 1, title: 'Personal Information' },
    { number: 2, title: 'Rating & Content' },
    { number: 3, title: 'Review & Submit' }
  ];

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    }

    if (step === 2) {
      if (formData.rating === 0) newErrors.rating = 'Please select a rating';
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.feedback.trim()) newErrors.feedback = 'Feedback is required';
    }

    if (step === 3) {
      if (!formData.consent) newErrors.consent = 'You must consent to publish your testimonial';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof TestimonialFormData, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    try {
      setLoading(true);
      await testimonialAPI.submitTestimonial(formData);
      navigate('/testimonials', { 
        state: { message: 'Testimonial submitted successfully! It will be reviewed before being published.' }
      });
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      setErrors({ submit: 'Failed to submit testimonial. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="step-indicator">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <div className={`step ${currentStep === step.number ? 'active' : currentStep > step.number ? 'completed' : ''}`}>
            <div className="step-number">{step.number}</div>
            <span>{step.title}</span>
          </div>
          {index < steps.length - 1 && <div className="step-line" />}
        </React.Fragment>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="form-section">
      <h2>Personal Information</h2>
      <div className="form-group">
        <label className="form-label">Full Name *</label>
        <input
          type="text"
          className="form-control"
          value={formData.fullName}
          onChange={(e) => handleInputChange('fullName', e.target.value)}
        />
        {errors.fullName && <div className="text-danger">{errors.fullName}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Email Address *</label>
        <input
          type="email"
          className="form-control"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
        />
        {errors.email && <div className="text-danger">{errors.email}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Designation</label>
        <input
          type="text"
          className="form-control"
          value={formData.designation}
          onChange={(e) => handleInputChange('designation', e.target.value)}
          placeholder="e.g., CEO, Manager, Developer"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Company Name</label>
        <input
          type="text"
          className="form-control"
          value={formData.companyName}
          onChange={(e) => handleInputChange('companyName', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Profile Picture URL (Optional)</label>
        <input
          type="url"
          className="form-control"
          value={formData.profilePicture}
          onChange={(e) => handleInputChange('profilePicture', e.target.value)}
          placeholder="https://example.com/your-photo.jpg"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-section">
      <h2>Rating & Content</h2>
      
      <div className="form-group">
        <label className="form-label">Rating *</label>
        <StarRating
          rating={formData.rating}
          onRatingChange={(rating) => handleInputChange('rating', rating)}
        />
        {errors.rating && <div className="text-danger">{errors.rating}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Testimonial Title *</label>
        <input
          type="text"
          className="form-control"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          placeholder="Give your testimonial a catchy title"
        />
        {errors.title && <div className="text-danger">{errors.title}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Your Feedback *</label>
        <textarea
          className="form-control"
          rows={6}
          value={formData.feedback}
          onChange={(e) => handleInputChange('feedback', e.target.value)}
          placeholder="Share your detailed experience and thoughts..."
        />
        {errors.feedback && <div className="text-danger">{errors.feedback}</div>}
      </div>

      <div className="form-group">
        <label className="form-label">Image URL (Optional)</label>
        <input
          type="url"
          className="form-control"
          value={formData.image}
          onChange={(e) => handleInputChange('image', e.target.value)}
          placeholder="https://example.com/your-image.jpg"
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-section">
      <h2>Review & Submit</h2>
      
      <div className="card">
        <h3>Review Your Testimonial</h3>
        
        <div className="testimonial-header">
          <img
            src={formData.profilePicture || '/default-avatar.svg'}
            alt={formData.fullName}
            className="testimonial-avatar"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/default-avatar.svg';
            }}
          />
          <div className="testimonial-info">
            <h4>{formData.fullName}</h4>
            <p>
              {formData.designation}
              {formData.companyName && ` at ${formData.companyName}`}
            </p>
          </div>
        </div>

        <div className="testimonial-rating">
          <StarRating rating={formData.rating} readonly />
        </div>

        <h4 className="testimonial-title">{formData.title}</h4>
        <p className="testimonial-snippet">{formData.feedback}</p>

        {formData.image && (
          <div className="mt-3">
            <img
              src={formData.image}
              alt="Testimonial"
              style={{ maxWidth: '100%', height: 'auto', borderRadius: '5px' }}
            />
          </div>
        )}
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          id="consent"
          checked={formData.consent}
          onChange={(e) => handleInputChange('consent', e.target.checked)}
        />
        <label htmlFor="consent">
          I consent to my testimonial being published on the website *
        </label>
        {errors.consent && <div className="text-danger">{errors.consent}</div>}
      </div>

      {errors.submit && <div className="text-danger">{errors.submit}</div>}
    </div>
  );

  return (
    <div className="container">
      <div className="text-center mb-4">
        <h1>Submit Your Testimonial</h1>
        <p className="text-muted">Share your experience with our community</p>
      </div>

      {renderStepIndicator()}

      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}

      <div className="form-actions">
        {currentStep > 1 && (
          <button className="btn btn-secondary" onClick={handlePrevious}>
            Previous
          </button>
        )}
        
        {currentStep < 3 ? (
          <button className="btn btn-primary" onClick={handleNext}>
            Next
          </button>
        ) : (
          <button
            className="btn btn-success"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" text="" />
                Submitting...
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Submit Testimonial
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default SubmitTestimonial;
