import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JobList from '../components/technician/JobList';
import ProfileSetup from '../components/technician/ProfileSetup';

const TechnicianDashboard = () => {
  const [activeTab, setActiveTab] = useState('jobs');
  const [profileComplete, setProfileComplete] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if technician profile is complete
    // In a real app, this would fetch from API
    const isComplete = localStorage.getItem('technicianProfileComplete') === 'true';
    setProfileComplete(isComplete);
  }, []);

  const handleProfileComplete = () => {
    setProfileComplete(true);
    localStorage.setItem('technicianProfileComplete', 'true');
  };

  return (
    <div className="technician-dashboard">
      <div className="dashboard-header">
        <h1>Technician Dashboard</h1>
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'jobs' ? 'active' : ''} 
            onClick={() => setActiveTab('jobs')}
          >
            My Jobs
          </button>
          <button 
            className={activeTab === 'profile' ? 'active' : ''} 
            onClick={() => setActiveTab('profile')}
          >
            My Profile
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {!profileComplete && activeTab !== 'profile' ? (
          <div className="profile-reminder">
            <p>Please complete your profile to start receiving jobs</p>
            <button onClick={() => setActiveTab('profile')}>Complete Profile</button>
          </div>
        ) : null}
        
        {activeTab === 'jobs' && <JobList />}
        {activeTab === 'profile' && <ProfileSetup onComplete={handleProfileComplete} />}
      </div>
    </div>
  );
};

export default TechnicianDashboard;