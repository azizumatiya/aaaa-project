import React, { useState, useEffect } from 'react';
import { getTechnicianJobs } from '../../services/api';
import JobCard from './JobCard';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, accepted, completed

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // In a real app, this would fetch from API
        const response = await getTechnicianJobs();
        setJobs(response);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.status === filter;
  });

  if (loading) return <div className="loading">Loading jobs...</div>;

  return (
    <div className="job-list">
      <div className="job-filters">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All Jobs
        </button>
        <button 
          className={filter === 'pending' ? 'active' : ''} 
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button 
          className={filter === 'accepted' ? 'active' : ''} 
          onClick={() => setFilter('accepted')}
        >
          Accepted
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>
      
      {filteredJobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        <div className="job-cards">
          {filteredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default JobList;