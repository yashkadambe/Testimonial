import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI, Testimonial } from '../services/api';
import StarRating from '../components/StarRating';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    page: 1
  });
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchTestimonials = useCallback(async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getTestimonials(filters);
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

  const handleStatusChange = (status: string) => {
    setFilters(prev => ({
      ...prev,
      status,
      page: 1
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({
      ...prev,
      page
    }));
  };

  const handleApprove = async (id: string) => {
    try {
      setActionLoading(id);
      await adminAPI.approveTestimonial(id);
      await fetchTestimonials();
    } catch (error) {
      console.error('Error approving testimonial:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: string) => {
    try {
      setActionLoading(id);
      await adminAPI.rejectTestimonial(id);
      await fetchTestimonials();
    } catch (error) {
      console.error('Error rejecting testimonial:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this testimonial? This action cannot be undone.')) {
      try {
        setActionLoading(id);
        await adminAPI.deleteTestimonial(id);
        await fetchTestimonials();
      } catch (error) {
        console.error('Error deleting testimonial:', error);
      } finally {
        setActionLoading(null);
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      pending: 'status-pending',
      approved: 'status-approved',
      rejected: 'status-rejected'
    };
    
    return (
      <span className={`status-badge ${statusClasses[status as keyof typeof statusClasses]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center">
          <h2>Loading testimonials...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Admin Dashboard</h1>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/admin/login')}
        >
          Logout
        </button>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="status">Filter by Status:</label>
          <select
            id="status"
            value={filters.status}
            onChange={(e) => handleStatusChange(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="admin-dashboard">
        <div className="admin-header">
          <h2>Testimonials Management</h2>
          <p>Review and moderate submitted testimonials</p>
        </div>

        {testimonials.length === 0 ? (
          <div className="text-center p-4">
            <h3>No testimonials found</h3>
            <p className="text-muted">Try adjusting your filters</p>
          </div>
        ) : (
          <div>
            {testimonials.map((testimonial) => (
              <div key={testimonial._id} className="card">
                <div className="d-flex justify-content-between align-items-start mb-3">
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
                      <p className="text-muted">
                        {testimonial.email} • {new Date(testimonial.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(testimonial.status)}
                </div>

                <div className="testimonial-rating">
                  <StarRating rating={testimonial.rating} readonly />
                </div>

                <h4 className="testimonial-title">{testimonial.title}</h4>
                <p className="testimonial-snippet">{testimonial.feedback}</p>

                {testimonial.image && (
                  <div className="mt-3">
                    <img
                      src={testimonial.image}
                      alt="Testimonial"
                      style={{ maxWidth: '300px', height: 'auto', borderRadius: '5px' }}
                    />
                  </div>
                )}

                <div className="admin-actions">
                  {testimonial.status === 'pending' && (
                    <>
                      <button
                        className="btn btn-success"
                        onClick={() => handleApprove(testimonial._id)}
                        disabled={actionLoading === testimonial._id}
                      >
                        {actionLoading === testimonial._id ? 'Processing...' : 'Approve'}
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleReject(testimonial._id)}
                        disabled={actionLoading === testimonial._id}
                      >
                        {actionLoading === testimonial._id ? 'Processing...' : 'Reject'}
                      </button>
                    </>
                  )}
                  
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(testimonial._id)}
                    disabled={actionLoading === testimonial._id}
                  >
                    {actionLoading === testimonial._id ? 'Processing...' : 'Delete'}
                  </button>
                </div>

                {testimonial.reviewedAt && (
                  <div className="mt-2">
                    <small className="text-muted">
                      Reviewed by {testimonial.reviewedBy} on {new Date(testimonial.reviewedAt).toLocaleDateString()}
                    </small>
                  </div>
                )}
              </div>
            ))}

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
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
