import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/customer/SearchBar';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Find Trusted Local Services</h1>
          <p>Connect with verified professionals for all your home service needs</p>
          <SearchBar />
        </div>
      </section>
      
      <section className="features">
        <div className="feature">
          <div className="feature-icon">🔍</div>
          <h3>Easy Search</h3>
          <p>Find the right service provider in your area with our simple search</p>
        </div>
        
        <div className="feature">
          <div className="feature-icon">✅</div>
          <h3>Verified Professionals</h3>
          <p>All our service providers are background checked and verified</p>
        </div>
        
        <div className="feature">
          <div className="feature-icon">💳</div>
          <h3>Secure Payments</h3>
          <p>Pay safely through our platform with multiple payment options</p>
        </div>
        
        <div className="feature">
          <div className="feature-icon">⭐</div>
          <h3>Reviews & Ratings</h3>
          <p>Make informed decisions with genuine reviews from customers</p>
        </div>
      </section>
      
      <section className="cta">
        <h2>Join Our Platform</h2>
        <div className="cta-buttons">
          <Link to="/signup" className="btn btn-primary">Sign Up as Customer</Link>
          <Link to="/signup" className="btn btn-secondary">Register as Service Provider</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;