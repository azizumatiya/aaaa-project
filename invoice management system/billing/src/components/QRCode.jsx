// src/components/QRCode.js
import React, { useEffect, useRef } from 'react';

const QRCode = ({ text, size = 150 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !text) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const size = 150;
    const padding = 10;
    const qrSize = size - (padding * 2);
    
    // Clear canvas
    ctx.clearRect(0, 0, size, size);
    
    // Set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    
    // Simple placeholder for QR code
    // In a real implementation, you would use a QR code library like qrcode.js
    ctx.fillStyle = '#000000';
    ctx.fillRect(padding, padding, qrSize, qrSize);
    
    // Add some pattern to make it look like a QR code
    ctx.fillStyle = '#ffffff';
    const cellSize = qrSize / 25;
    
    // Create a simple pattern
    for (let i = 0; i < 25; i++) {
      for (let j = 0; j < 25; j++) {
        if ((i + j) % 2 === 0 || (i % 3 === 0 && j % 3 === 0)) {
          ctx.fillRect(
            padding + i * cellSize,
            padding + j * cellSize,
            cellSize,
            cellSize
          );
        }
      }
    }
    
    // Add corner squares
    ctx.fillStyle = '#000000';
    ctx.fillRect(padding, padding, 7 * cellSize, 7 * cellSize);
    ctx.fillRect(padding + 18 * cellSize, padding, 7 * cellSize, 7 * cellSize);
    ctx.fillRect(padding, padding + 18 * cellSize, 7 * cellSize, 7 * cellSize);
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(padding + cellSize, padding + cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillRect(padding + 19 * cellSize, padding + cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillRect(padding + cellSize, padding + 19 * cellSize, 5 * cellSize, 5 * cellSize);
  }, [text, size]);

  return (
    <div className="flex justify-center">
      <div className="bg-white p-2 border border-gray-200 rounded">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
        />
      </div>
    </div>
  );
};

export default QRCode;