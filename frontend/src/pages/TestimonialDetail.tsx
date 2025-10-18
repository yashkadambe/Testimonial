import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { testimonialAPI, Testimonial } from '../services/api';
import StarRating from '../components/StarRating';

const TestimonialDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [testimonial, setTestimonial] = useState<Testimonial | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTestimonial = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await testimonialAPI.getTestimonial(id);
        setTestimonial(data);
      } catch (err) {
        setError('Testimonial not found');
        console.error('Error fetching testimonial:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonial();
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Loading testimonial...</h2>
        </div>
      </div>
    );
  }

  if (error || !testimonial) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Testimonial not found</h2>
          <p className="text-muted">The testimonial you're looking for doesn't exist or has been removed.</p>
          <button className="btn btn-primary" onClick={() => navigate('/testimonials')}>
            Back to Testimonials
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="testimonial-header">
          <img
            src={testimonial.profilePicture || '/default-avatar.svg'}
            alt={testimonial.fullName}
            className="testimonial-avatar"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/default-avatar.svg';
            }}
          />
          <div className="testimonial-info">
            <h1>{testimonial.fullName}</h1>
            <p className="text-muted">
              {testimonial.designation}
              {testimonial.companyName && ` at ${testimonial.companyName}`}
            </p>
            <p className="text-muted">
              Submitted on {new Date(testimonial.submittedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="testimonial-rating">
          <StarRating rating={testimonial.rating} readonly />
        </div>

        <h2 className="testimonial-title">{testimonial.title}</h2>
        
        <div className="testimonial-content">
          <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>
            {testimonial.feedback}
          </p>
        </div>

        {testimonial.image && (
          <div className="mt-4">
            <img
              src={testimonial.image}
              alt="Testimonial"
              style={{
                width: '100%',
                maxWidth: '600px',
                height: 'auto',
                borderRadius: '10px',
                margin: '0 auto',
                display: 'block'
              }}
            />
          </div>
        )}

        <div className="d-flex justify-content-between mt-4">
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/testimonials')}
          >
            Back to Testimonials
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/submit')}
          >
            Share Your Experience
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialDetail;
