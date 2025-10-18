import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Share Your Experience</h1>
          <p>Help others by sharing your testimonial and reading experiences from our community</p>
          <div className="d-flex gap-3 justify-content-center animate-slide-up">
            <Link to="/submit" className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Submit Testimonial
            </Link>
            <Link to="/testimonials" className="btn btn-secondary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              View Testimonials
            </Link>
          </div>
        </div>
      </section>

      <section className="container mt-4">
        <div className="text-center mb-4 animate-fade-in">
          <h2>Why Share Your Testimonial?</h2>
          <p className="text-muted">Your feedback helps others make informed decisions</p>
        </div>
        
        <div className="grid grid-3">
          <div className="card text-center animate-slide-up">
            <div style={{ 
              width: '64px', 
              height: '64px', 
              background: 'var(--gradient)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 20px',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3>Help Others</h3>
            <p>Share your experience to help others make better decisions and build trust in our community</p>
          </div>
          
          <div className="card text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              background: 'var(--gradient-secondary)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 20px',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27,6.96 12,12.01 20.73,6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <h3>Build Community</h3>
            <p>Join a vibrant community of people sharing their experiences and connecting with others</p>
          </div>
          
          <div className="card text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              background: 'var(--gradient-accent)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 20px',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4"/>
                <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"/>
                <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"/>
                <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"/>
                <path d="M12 21c0-1 1-3 3-3s3 2 3 3-1 3-3 3-3-2-3-3"/>
              </svg>
            </div>
            <h3>Easy Process</h3>
            <p>Simple and quick testimonial submission process that takes just a few minutes</p>
          </div>
        </div>
      </section>

      <section className="container mt-4" style={{ marginTop: '80px' }}>
        <div className="text-center mb-4 animate-fade-in">
          <h2>What Our Community Says</h2>
          <p className="text-muted">Real experiences from real people</p>
        </div>
        
        <div className="grid grid-2">
          <div className="card animate-slide-up">
            <div className="testimonial-header">
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: 'var(--gradient)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.25rem'
              }}>
                A
              </div>
              <div className="testimonial-info">
                <h4>Alex Johnson</h4>
                <p>CEO at TechCorp</p>
              </div>
            </div>
            <div className="testimonial-rating">
              <div className="star-rating">
                {[1,2,3,4,5].map(star => (
                  <span key={star} className="star active">★</span>
                ))}
              </div>
            </div>
            <h4 className="testimonial-title">"Amazing Experience"</h4>
            <p className="testimonial-snippet">
              "This platform has been incredible for our team. The testimonials we've received have helped us build trust with new clients and showcase our success stories effectively."
            </p>
          </div>
          
          <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="testimonial-header">
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: 'var(--gradient-secondary)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.25rem'
              }}>
                S
              </div>
              <div className="testimonial-info">
                <h4>Sarah Chen</h4>
                <p>Marketing Director</p>
              </div>
            </div>
            <div className="testimonial-rating">
              <div className="star-rating">
                {[1,2,3,4,5].map(star => (
                  <span key={star} className="star active">★</span>
                ))}
              </div>
            </div>
            <h4 className="testimonial-title">"Highly Recommended"</h4>
            <p className="testimonial-snippet">
              "The user experience is fantastic and the community is very supportive. I've been able to connect with other professionals and share valuable insights."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


