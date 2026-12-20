import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3>{job.title}</h3>
        <span className={`status ${job.status}`}>{job.status}</span>
      </div>
      <div className="job-details">
        <p><strong>Customer:</strong> {job.customer}</p>
        <p><strong>Date:</strong> {job.date} at {job.time}</p>
        <p><strong>Location:</strong> {job.address}</p>
        <p><strong>Description:</strong> {job.description}</p>
      </div>
      <div className="job-actions">
        <Link to={`/technician/job/${job.id}`} className="btn btn-primary">View Details</Link>
      </div>
    </div>
  );
};

export default JobCard;