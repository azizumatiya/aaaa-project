// src/components/PrintStyles.js
import React from 'react';

const PrintStyles = () => {
  return (
    <style jsx global>{`
      @media print {
        body * {
          visibility: hidden;
        }
        .print-invoice, .print-invoice * {
          visibility: visible !important;
        }
        .print-invoice {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          border: none;
        }
        .no-print {
          display: none !important;
        }
      }
    `}</style>
  );
};

export default PrintStyles;