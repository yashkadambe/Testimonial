import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';
import SubmitTestimonial from './SubmitTestimonial';
import TestimonialsList from './TestimonialsList';
import TestimonialDetail from './TestimonialDetail';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '90px', paddingBottom: '24px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/submit" element={<SubmitTestimonial />} />
          <Route path="/testimonials" element={<TestimonialsList />} />
          <Route path="/testimonial/:id" element={<TestimonialDetail />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;


