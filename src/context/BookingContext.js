"use client";
import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [defaultService, setDefaultService] = useState(null);

  const openBooking = (service) => {
    setDefaultService(service || null);
    setOpen(true);
  };

  const closeBooking = () => setOpen(false);

  return (
    <BookingContext.Provider value={{ open, defaultService, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}