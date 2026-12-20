// src/app/services/components/Step3.tsx
import React from 'react';

interface Step3Props {
  date: string;
  onDateChange: (value: string) => void;
  time: string;
  onTimeChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
  onNext: () => void;
  bookedSlots: { date: string; time: string }[];
}

const Step3: React.FC<Step3Props> = ({ 
  date, 
  onDateChange, 
  time, 
  onTimeChange, 
  notes, 
  onNotesChange, 
  onNext,
  bookedSlots
}) => {
  // Generate time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];
  
  // Check if a time slot is booked
  const isTimeSlotBooked = (timeSlot: string) => {
    return bookedSlots.some(slot => slot.date === date && slot.time === timeSlot);
  };
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Pick Date and Time</h2>
      <input
        type="date"
        value={date}
        onChange={(e) => onDateChange(e.target.value)}
        min={(() => {
          const d = new Date();
          d.setDate(d.getDate() + 1);
          return d.toISOString().split('T')[0];
        })()}
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
      />
      
      <div className="mb-4">
        <h3 className="font-medium text-gray-700 mb-2">Available Time Slots</h3>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((timeSlot) => (
            <button
              key={timeSlot}
              onClick={() => !isTimeSlotBooked(timeSlot) && onTimeChange(timeSlot)}
              disabled={isTimeSlotBooked(timeSlot)}
              className={`p-2 border rounded-lg text-center ${
                time === timeSlot 
                  ? 'bg-blue-500 text-white border-blue-500' 
                  : isTimeSlotBooked(timeSlot)
                    ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                    : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              {timeSlot}
              {isTimeSlotBooked(timeSlot) && <span className="block text-xs">Booked</span>}
            </button>
          ))}
        </div>
      </div>
      
      <textarea
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Any special requirements"
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
        rows={2}
      />
      <div className="text-center">
        <button
          onClick={onNext}
          className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Step3;