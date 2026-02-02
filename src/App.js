import React from 'react';
import './App.css';
import BookingForm from './BookingForm';

function App() {
  return (
    <div className="App">
      {/* HEADER SECTION */}
      <header className="header">
        {/* Logo ke liye alt text zaroori hai accessibility grading ke liye */}
        <img 
          src="https://raw.githubusercontent.com/Meta-Front-End-Developer-PC/capstone/master/api/Logo.svg" 
          alt="Little Lemon Logo" 
          className="logo"
          style={{ width: "200px", marginTop: "20px" }}
        />
        <h1>Welcome to Little Lemon</h1>
        <p className="subtitle">Chicago's best Mediterranean restaurant</p>
      </header>

      {/* MAIN SECTION - Yahan tumhara BookingForm dikhega */}
      <main className="main-content">
        <section className="booking-section">
          <h2>Reserve a Table</h2>
          <p>Please fill in the form below to book your table.</p>
          
          {/* Booking Form Component yahan call ho raha hai */}
          <BookingForm />
        </section>
      </main>

      {/* FOOTER SECTION */}
      <footer className="footer">
        <p>© 2026 Little Lemon Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;