import React, { useState } from "react";

function BookingForm() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Table booked for ${guests} guests on ${date} for ${occasion}!`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", maxWidth: "200px", gap: "20px" }}>
      {/* Accessibility ke liye htmlFor aur id match hona chahiye */}
      <label htmlFor="res-date">Choose date</label>
      <input 
        type="date" 
        id="res-date" 
        value={date} 
        onChange={(e) => setDate(e.target.value)} 
        required // Yeh validation hai
      />

      <label htmlFor="guests">Number of guests</label>
      <input 
        type="number" 
        placeholder="1" 
        min="1" 
        max="10" 
        id="guests" 
        value={guests} 
        onChange={(e) => setGuests(e.target.value)} 
        required 
      />

      <label htmlFor="occasion">Occasion</label>
      <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      {/* Button tabhi chalega jab date select hogi - Yeh UX improvement hai */}
      <button type="submit" disabled={!date} aria-label="On Click">
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm; 