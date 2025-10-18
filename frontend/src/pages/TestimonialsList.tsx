import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { testimonialAPI, Testimonial } from '../services/api';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import SuccessMessage from '../components/SuccessMessage';

const TestimonialsList: React.FC = () => {
  const location = useLocation();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    rating: '' as string,
    designation: '',
    page: 1
  });
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const fetchTestimonials = useCallback(async () => {
    try {
      setLoading(true);
      const apiFilters = {
        ...filters,
        rating: filters.rating ? parseInt(filters.rating) : undefined
      };
      const response = await testimonialAPI.getTestimonials(apiFilters);
      setTestimonials(response.testimonials);
      setTotalPages(response.totalPages);
      setCurrentPage(response.currentPage);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  useEffect(() => {
    if (location.state?.message) {
      setShowSuccessMessage(true);
      // Clear the message from location state
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({
      ...prev,
      page
    }));
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center mb-4">
          <h1>Customer Testimonials</h1>
          <p className="text-muted">Read what our customers have to say about us</p>
        </div>
        <LoadingSpinner size="lg" text="Loading testimonials..." className="py-20" />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="text-center mb-4">
        <h1>Customer Testimonials</h1>
        <p className="text-muted">Read what our customers have to say about us</p>
      </div>

      {showSuccessMessage && (
        <SuccessMessage
          message={location.state?.message || "Testimonial submitted successfully! It will be reviewed before being published."}
          onClose={() => setShowSuccessMessage(false)}
        />
      )}

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="rating">Filter by Rating:</label>
          <select
            id="rating"
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>

          <label htmlFor="designation">Filter by Designation:</label>
          <select
            id="designation"
            value={filters.designation}
            onChange={(e) => handleFilterChange('designation', e.target.value)}
          >
            <option value="">All Designations</option>
            <option value="CEO">CEO</option>
            <option value="Manager">Manager</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center">
          <h3>No testimonials found</h3>
          <p className="text-muted">Try adjusting your filters or check back later</p>
        </div>
      ) : (
        <>
          <div className="grid grid-2">
            {testimonials.map((testimonial) => (
              <Link
                key={testimonial._id}
                to={`/testimonial/${testimonial._id}`}
                className="testimonial-card"
              >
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
                    <h3>{testimonial.fullName}</h3>
                    <p>
                      {testimonial.designation}
                      {testimonial.companyName && ` at ${testimonial.companyName}`}
                    </p>
                  </div>
                </div>
                
                <div className="testimonial-rating">
                  <StarRating rating={testimonial.rating} readonly />
                </div>
                
                <h4 className="testimonial-title">{testimonial.title}</h4>
                <p className="testimonial-snippet">
                  {testimonial.feedback.length > 150
                    ? `${testimonial.feedback.substring(0, 150)}...`
                    : testimonial.feedback}
                </p>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="text-center mt-4">
              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span className="d-flex align-items-center">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="btn btn-secondary"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TestimonialsList;
