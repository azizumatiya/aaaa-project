import React from 'react';

const Analytics = ({ data }) => {
  return (
    <div className="analytics-dashboard">
      <h2>Platform Analytics</h2>
      
      <div className="analytics-overview">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-value">{data.totalUsers}</p>
        </div>
        
        <div className="stat-card">
          <h3>Total Businesses</h3>
          <p className="stat-value">{data.totalBusinesses}</p>
        </div>
        
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-value">{data.totalBookings}</p>
        </div>
        
        <div className="stat-card">
          <h3>Conversion Rate</h3>
          <p className="stat-value">{data.conversionRate}%</p>
        </div>
        
        <div className="stat-card">
          <h3>Monthly Revenue</h3>
          <p className="stat-value">${data.monthlyRevenue.toLocaleString()}</p>
        </div>
      </div>
      
      <div className="analytics-charts">
        <div className="chart-container">
          <h3>Top Categories</h3>
          <div className="category-list">
            {data.topCategories.map((category, index) => (
              <div key={index} className="category-item">
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="chart-container">
          <h3>Revenue Trend</h3>
          <div className="revenue-chart">
            {/* In a real app, this would be a chart from a library like Chart.js */}
            <div className="chart-placeholder">
              Revenue trend chart would be displayed here
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;