import React, { useState, useEffect } from 'react';

const DisputeManager = () => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [resolution, setResolution] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    // In a real app, this would fetch from API
    const fetchDisputes = async () => {
      try {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
          setDisputes([
            {
              id: '1',
              bookingId: 'booking-123',
              customer: 'John Doe',
              provider: 'Quick Fix Plumbing',
              issue: 'Service not completed as promised',
              status: 'open',
              createdAt: '2023-06-10'
            },
            {
              id: '2',
              bookingId: 'booking-456',
              customer: 'Jane Smith',
              provider: 'Bright Spark Electricians',
              issue: 'Overcharged for service',
              status: 'open',
              createdAt: '2023-06-12'
            }
          ]);
          setLoading(false);
        }, 500);
      } catch (error) {
        console.error('Error fetching disputes:', error);
        setLoading(false);
      }
    };

    fetchDisputes();
  }, []);

  const handleResolve = (id) => {
    // In a real app, this would call an API
    setDisputes(prev => prev.filter(dispute => dispute.id !== id));
    setSelectedDispute(null);
    setActionMessage('Dispute resolved successfully!');
    
    // Clear message after delay
    setTimeout(() => setActionMessage(''), 3000);
  };

  if (loading) return <div className="loading">Loading disputes...</div>;

  return (
    <div className="dispute-manager">
      <h2>Dispute Management</h2>
      
      {actionMessage && <div className="action-message">{actionMessage}</div>}
      
      {disputes.length === 0 ? (
        <p>No open disputes</p>
      ) : (
        <div className="dispute-container">
          <div className="dispute-list">
            {disputes.map(dispute => (
              <div 
                key={dispute.id} 
                className={`dispute-item ${selectedDispute?.id === dispute.id ? 'selected' : ''}`}
                onClick={() => setSelectedDispute(dispute)}
              >
                <div className="dispute-header">
                  <h3>Dispute #{dispute.id}</h3>
                  <span className={`status ${dispute.status}`}>{dispute.status}</span>
                </div>
                <p><strong>Booking:</strong> {dispute.bookingId}</p>
                <p><strong>Customer:</strong> {dispute.customer}</p>
                <p><strong>Provider:</strong> {dispute.provider}</p>
                <p><strong>Issue:</strong> {dispute.issue}</p>
                <p><strong>Created:</strong> {dispute.createdAt}</p>
              </div>
            ))}
          </div>
          
          {selectedDispute && (
            <div className="dispute-details">
              <h3>Dispute #{selectedDispute.id} Details</h3>
              <div className="dispute-info">
                <p><strong>Booking ID:</strong> {selectedDispute.bookingId}</p>
                <p><strong>Customer:</strong> {selectedDispute.customer}</p>
                <p><strong>Provider:</strong> {selectedDispute.provider}</p>
                <p><strong>Issue:</strong> {selectedDispute.issue}</p>
                <p><strong>Status:</strong> {selectedDispute.status}</p>
                <p><strong>Created:</strong> {selectedDispute.createdAt}</p>
              </div>
              
              <div className="resolution-form">
                <h4>Resolution</h4>
                <textarea
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  placeholder="Enter resolution details..."
                  rows={4}
                />
                <button 
                  className="resolve-btn" 
                  onClick={() => handleResolve(selectedDispute.id)}
                  disabled={!resolution}
                >
                  Resolve Dispute
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DisputeManager;