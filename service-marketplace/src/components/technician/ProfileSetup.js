import React, { useState } from 'react';

const ProfileSetup = ({ onComplete }) => {
  const [skills, setSkills] = useState('');
  const [area, setArea] = useState('');
  const [charges, setCharges] = useState('');
  const [workingHours, setWorkingHours] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // In a real app, this would submit to API
      console.log({ skills, area, charges, workingHours });
      
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        onComplete();
      }, 1000);
    } catch (error) {
      console.error('Error setting up profile:', error);
      setLoading(false);
    }
  };

  return (
    <div className="profile-setup">
      <h2>Complete Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="skills">Skills/Services</label>
          <input
            type="text"
            id="skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g., Plumbing, Electrical, HVAC"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="area">Service Area</label>
          <input
            type="text"
            id="area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g., New York City"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="charges">Hourly Rate</label>
          <input
            type="text"
            id="charges"
            value={charges}
            onChange={(e) => setCharges(e.target.value)}
            placeholder="e.g., $50/hour"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="workingHours">Working Hours</label>
          <input
            type="text"
            id="workingHours"
            value={workingHours}
            onChange={(e) => setWorkingHours(e.target.value)}
            placeholder="e.g., Mon-Fri: 9AM-5PM"
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default ProfileSetup;