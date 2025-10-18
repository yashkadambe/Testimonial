import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Testimonial {
  _id: string;
  fullName: string;
  email: string;
  designation?: string;
  companyName?: string;
  profilePicture?: string;
  rating: number;
  title: string;
  feedback: string;
  image?: string;
  status: 'pending' | 'approved' | 'rejected';
  consent: boolean;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface TestimonialFormData {
  fullName: string;
  email: string;
  designation?: string;
  companyName?: string;
  profilePicture?: string;
  rating: number;
  title: string;
  feedback: string;
  image?: string;
  consent: boolean;
}

export interface TestimonialsResponse {
  testimonials: Testimonial[];
  totalPages: number;
  currentPage: number;
  total: number;
}

// Testimonial API calls
export const testimonialAPI = {
  // Get all approved testimonials
  getTestimonials: async (params?: {
    rating?: number;
    designation?: string;
    page?: number;
    limit?: number;
  }): Promise<TestimonialsResponse> => {
    const response = await api.get('/testimonials', { params });
    return response.data;
  },

  // Get single testimonial by ID
  getTestimonial: async (id: string): Promise<Testimonial> => {
    const response = await api.get(`/testimonials/${id}`);
    return response.data;
  },

  // Submit new testimonial
  submitTestimonial: async (data: TestimonialFormData): Promise<Testimonial> => {
    const response = await api.post('/testimonials', data);
    return response.data.testimonial;
  },
};

// Admin API calls
export const adminAPI = {
  // Admin login
  login: async (email: string, password: string): Promise<{ message: string; admin: any }> => {
    const response = await api.post('/admin/login', { email, password });
    return response.data;
  },

  // Get all testimonials for admin
  getTestimonials: async (params?: {
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<TestimonialsResponse> => {
    const response = await api.get('/admin/testimonials', { params });
    return response.data;
  },

  // Approve testimonial
  approveTestimonial: async (id: string): Promise<Testimonial> => {
    const response = await api.put(`/admin/testimonials/${id}/approve`);
    return response.data.testimonial;
  },

  // Reject testimonial
  rejectTestimonial: async (id: string): Promise<Testimonial> => {
    const response = await api.put(`/admin/testimonials/${id}/reject`);
    return response.data.testimonial;
  },

  // Delete testimonial
  deleteTestimonial: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/admin/testimonials/${id}`);
    return response.data;
  },
};

export default api;


