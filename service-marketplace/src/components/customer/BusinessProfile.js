import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBusinessDetails } from '../../services/api';
import BookingForm from './BookingForm';

const BusinessProfile = () => {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchBusinessDetails = async () => {
      try {
        setLoading(true);
        const details = await getBusinessDetails(id);
        setBusiness(details);
      } catch (error) {
        console.error('Error fetching business details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessDetails();
  }, [id]);

  if (loading) return <div className="loading">Loading business details...</div>;
  if (!business) return <div className="error">Business not found</div>;

  return (
    <div className="business-profile">
      <div className="business-header">
        <h1>{business.name}</h1>
        <div className="business-meta">
          <span className="rating">★ {business.rating} ({business.reviews} reviews)</span>
          <span className="price-range">{business.priceRange}</span>
          <span className="category">{business.category}</span>
        </div>
      </div>
      
      <div className="business-content">
        <div className="business-info">
          <div className="business-description">
            <h2>About</h2>
            <p>{business.description}</p>
          </div>
          
          <div className="business-details">
            <h2>Details</h2>
            <p><strong>Location:</strong> {business.location}</p>
            <p><strong>Contact:</strong> {business.contact}</p>
            <p><strong>Working Hours:</strong> {business.workingHours}</p>
          </div>
          
          <div className="business-services">
            <h2>Services</h2>
            <ul>
              {business.services.map((service, index) => (
                <li key={index}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="booking-section">
          <BookingForm businessId={business.id} />
        </div>
      </div>
      
      <div className="business-photos">
        <h2>Photos</h2>
        <div className="photo-gallery">
          {business.photos.map((photo, index) => (
            <div key={index} className="photo-placeholder">Photo {index + 1}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;