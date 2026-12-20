import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);

  const addBooking = (booking) => {
    setBookings(prev => [...prev, booking]);
  };

  const updateBooking = (id, updatedBooking) => {
    setBookings(prev => 
      prev.map(booking => booking.id === id ? { ...booking, ...updatedBooking } : booking)
    );
  };

  const value = {
    bookings,
    addBooking,
    updateBooking
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}