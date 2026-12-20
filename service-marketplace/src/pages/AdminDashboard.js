import React, { useState, useEffect } from 'react';
import { getPendingVerifications, getAnalytics } from '../services/api';
import VerificationList from '../components/admin/VerificationList';
import Analytics from '../components/admin/Analytics';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('verifications');
  const [pendingCount, setPendingCount] = useState(0);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get pending verifications count
        const verifications = await getPendingVerifications();
        setPendingCount(verifications.length);
        
        // Get analytics
        const analyticsData = await getAnalytics();
        setAnalytics(analyticsData);
      } catch (error) {
        console.error('Error fetching admin data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'verifications' ? 'active' : ''} 
            onClick={() => setActiveTab('verifications')}
          >
            Verifications 
            {pendingCount > 0 && <span className="badge">{pendingCount}</span>}
          </button>
          <button 
            className={activeTab === 'analytics' ? 'active' : ''} 
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'verifications' && <VerificationList />}
        {activeTab === 'analytics' && analytics && <Analytics data={analytics} />}
      </div>
    </div>
  );
};

export default AdminDashboard;