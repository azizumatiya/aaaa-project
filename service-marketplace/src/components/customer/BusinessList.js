import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchBusinesses } from '../../services/api';
import BusinessCard from './BusinessCard';

const BusinessList = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get('q');
  const loc = queryParams.get('loc');

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        setLoading(true);
        const results = await searchBusinesses(query, loc);
        setBusinesses(results);
      } catch (error) {
        console.error('Error fetching businesses:', error);
      } finally {
        setLoading(false);
      }
    };

    if (query && loc) {
      fetchBusinesses();
    }
  }, [query, loc]);

  if (loading) return <div className="loading">Loading businesses...</div>;

  return (
    <div className="business-list">
      <h2>Search Results for "{query}" in {loc}</h2>
      {businesses.length === 0 ? (
        <p>No businesses found. Try a different search.</p>
      ) : (
        <div className="business-grid">
          {businesses.map(business => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BusinessList;