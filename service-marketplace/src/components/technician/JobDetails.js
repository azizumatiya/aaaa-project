import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { updateBookingStatus } from '../../services/api';

const JobDetails = () => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  // In a real app, this would fetch job details from API
  // For demo purposes, we'll use mock data
  useState(() => {
    // Simulate API call
    setTimeout(() => {
      setJob({
        id: id,
        title: 'Plumbing Repair',
        customer: 'John Doe',
        address: '123 Main St, New York',
        date: '2023-06-15',
        time: '10:00 AM',
        description: 'Kitchen sink is leaking, needs repair',
        status: 'pending',
        price: '$120'
      });
      setLoading(false);
    }, 500);
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    try {
      setStatusMessage('Updating status...');
      await updateBookingStatus(id, newStatus);
      
      // Update local state
      setJob(prev => ({ ...prev, status: newStatus }));
      setStatusMessage(`Status updated to ${newStatus}`);
      
      // Clear message after delay
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (error) {
      setStatusMessage('Error updating status: ' + error.message);
    }
  };

  if (loading) return <div className="loading">Loading job details...</div>;
  if (!job) return <div className="error">Job not found</div>;

  return (
    <div className="job-details">
      <div className="job-header">
        <h1>{job.title}</h1>
        <span className={`status ${job.status}`}>{job.status}</span>
      </div>
      
      <div className="job-info">
        <div className="info-section">
          <h2>Customer Information</h2>
          <p><strong>Name:</strong> {job.customer}</p>
          <p><strong>Address:</strong> {job.address}</p>
        </div>
        
        <div className="info-section">
          <h2>Appointment Details</h2>
          <p><strong>Date:</strong> {job.date}</p>
          <p><strong>Time:</strong> {job.time}</p>
          <p><strong>Price:</strong> {job.price}</p>
        </div>
        
        <div className="info-section">
          <h2>Service Description</h2>
          <p>{job.description}</p>
        </div>
      </div>
      
      {statusMessage && <div className="status-message">{statusMessage}</div>}
      
      <div className="job-actions">
        {job.status === 'pending' && (
          <>
            <button 
              className="accept-btn" 
              onClick={() => handleStatusUpdate('accepted')}
            >
              Accept Job
            </button>
            <button 
              className="decline-btn" 
              onClick={() => handleStatusUpdate('declined')}
            >
              Decline
            </button>
          </>
        )}
        
        {job.status === 'accepted' && (
          <>
            <button 
              className="status-btn" 
              onClick={() => handleStatusUpdate('en_route')}
            >
              On My Way
            </button>
            <button 
              className="status-btn" 
              onClick={() => handleStatusUpdate('arrived')}
            >
              Arrived
            </button>
            <button 
              className="status-btn" 
              onClick={() => handleStatusUpdate('in_progress')}
            >
              Start Work
            </button>
          </>
        )}
        
        {job.status === 'in_progress' && (
          <button 
            className="complete-btn" 
            onClick={() => handleStatusUpdate('completed')}
          >
            Complete Job
          </button>
        )}
        
        <button className="back-btn" onClick={() => navigate('/technician')}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default JobDetails;