// src/components/WeldingHeader.jsx
import React from 'react';

const WeldingHeader = () => {
  return (
    <div className="welding-header p-4 rounded-lg">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white">
          <i className="fas fa-welding mr-2"></i>
          SIRAMIK
          <span className="text-blue-200">WELDING</span>
          <span className="text-orange-200">WORKERS</span>
        </h1>
      </div>
    </div>
  );
};

export default WeldingHeader;