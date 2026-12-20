import React, { useState, useEffect } from 'react';
import { getPendingVerifications, approveProvider } from '../../services/api';

const VerificationList = () => {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const fetchVerifications = async () => {
      try {
        setLoading(true);
        const data = await getPendingVerifications();
        setVerifications(data);
      } catch (error) {
        console.error('Error fetching verifications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVerifications();
  }, []);

  const handleApprove = async (id) => {
    try {
      setActionMessage('Processing approval...');
      await approveProvider(id);
      
      // Update local state
      setVerifications(prev => prev.filter(item => item.id !== id));
      setSelectedItem(null);
      setActionMessage('Provider approved successfully!');
      
      // Clear message after delay
      setTimeout(() => setActionMessage(''), 3000);
    } catch (error) {
      setActionMessage('Error approving provider: ' + error.message);
    }
  };

  const handleReject = (id) => {
    // In a real app, this would call an API
    setVerifications(prev => prev.filter(item => item.id !== id));
    setSelectedItem(null);
    setActionMessage('Provider rejected');
    
    // Clear message after delay
    setTimeout(() => setActionMessage(''), 3000);
  };

  if (loading) return <div className="loading">Loading verifications...</div>;

  return (
    <div className="verification-list">
      <h2>Pending Verifications</h2>
      
      {actionMessage && <div className="action-message">{actionMessage}</div>}
      
      {verifications.length === 0 ? (
        <p>No pending verifications</p>
      ) : (
        <div className="verification-container">
          <div className="verification-items">
            {verifications.map(item => (
              <div 
                key={item.id} 
                className={`verification-item ${selectedItem?.id === item.id ? 'selected' : ''}`}
                onClick={() => setSelectedItem(item)}
              >
                <div className="item-header">
                  <h3>{item.name}</h3>
                  <span className={`type ${item.type}`}>{item.type}</span>
                </div>
                <p>Submitted: {item.submittedAt}</p>
                <p>Status: <span className="status">{item.status}</span></p>
              </div>
            ))}
          </div>
          
          {selectedItem && (
            <div className="verification-details">
              <h3>{selectedItem.name} Details</h3>
              <p><strong>Type:</strong> {selectedItem.type}</p>
              <p><strong>Submitted:</strong> {selectedItem.submittedAt}</p>
              
              <div className="documents">
                <h4>Documents</h4>
                <ul>
                  {selectedItem.documents.map((doc, index) => (
                    <li key={index}>
                      <a href={`/documents/${doc}`} target="_blank" rel="noopener noreferrer">
                        {doc}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="verification-actions">
                <button 
                  className="approve-btn" 
                  onClick={() => handleApprove(selectedItem.id)}
                >
                  Approve
                </button>
                <button 
                  className="reject-btn" 
                  onClick={() => handleReject(selectedItem.id)}
                >
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VerificationList;