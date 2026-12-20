import React from 'react';
import { Link } from 'react-router-dom';

const BusinessCard = ({ business }) => {
  return (
    <div className="business-card">
      <div className="business-image">
        {/* Placeholder for business image */}
        <div className="image-placeholder">Image</div>
      </div>
      <div className="business-card-content">
        <h3>{business.name}</h3>
        <div className="business-meta">
          <span className="rating">★ {business.rating} ({business.reviews} reviews)</span>
          <span className="price-range">{business.priceRange}</span>
        </div>
        <p>{business.description}</p>
        <div className="business-actions">
          <Link to={`/business/${business.id}`} className="btn btn-primary">View Details</Link>
          <a href={`tel:${business.contact}`} className="btn btn-secondary">Call Now</a>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;