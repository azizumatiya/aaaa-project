import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query && location) {
      navigate(`/search?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location)}`);
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch}>
        <div className="search-inputs">
          <input
            type="text"
            placeholder="What service do you need?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <button type="submit">Search</button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;