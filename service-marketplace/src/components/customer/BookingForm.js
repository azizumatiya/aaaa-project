import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { createBooking } from '../../services/api';

const BookingForm = ({ businessId }) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoading(true);
    setMessage('');
    
    try {
      const bookingData = {
        businessId,
        customerId: user.id,
        date,
        time,
        description
      };
      
      const response = await createBooking(bookingData);
      
      if (response.success) {
        setMessage('Booking request sent successfully!');
        // Reset form
        setDate('');
        setTime('');
        setDescription('');
      }
    } catch (error) {
      setMessage('Error creating booking: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-form">
      <h2>Book a Service</h2>
      {message && <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>{message}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="time">Time</label>
          <input
            type="time"
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Service Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the service you need..."
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Book Now'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;