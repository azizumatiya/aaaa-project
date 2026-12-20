import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import SearchBar from '../components/customer/SearchBar';
import BusinessList from '../components/customer/BusinessList';

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState('search');
  const { user } = useAuth();

  return (
    <div className="customer-dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}</h1>
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'search' ? 'active' : ''} 
            onClick={() => setActiveTab('search')}
          >
            Search Services
          </button>
          <button 
            className={activeTab === 'bookings' ? 'active' : ''} 
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'search' && (
          <>
            <SearchBar />
            <BusinessList />
          </>
        )}
        {activeTab === 'bookings' && (
          <div className="my-bookings">
            <h2>My Bookings</h2>
            <p>Your bookings will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;