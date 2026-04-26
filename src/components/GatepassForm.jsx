// src/components/GatepassForm.jsx

import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './components.css'; // <-- Import the new stylesheet

function GatepassForm() {
  const [destination, setDestination] = useState('');
  const [purpose, setPurpose] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [duration, setDuration] = useState('2'); // Default duration
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destination || !purpose || !departureTime || !duration) {
      alert("Please fill out all fields.");
      return;
    }
    try {
      await addDoc(collection(db, "gatepassRequests"), {
        studentId: "Ravi", // Hardcoded student name for now
        destination: destination,
        purpose: purpose,
        departureTime: new Date(departureTime),
        durationHours: Number(duration),
        status: "Pending",
        requestTimestamp: serverTimestamp()
      });
      alert("Gatepass request submitted successfully!");
      setDestination('');
      setPurpose('');
      setDepartureTime('');
      setDuration('2');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error submitting request. Please try again.");
    }
  };

  return (
    <div className="card gatepass-form">
      <h2>Request Gatepass</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-field full-width">
          <label>Destination:</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
          />
        </div>

        <div className="form-field full-width">
          <label>Purpose:</label>
          <input
            type="text"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="Enter purpose"
          />
        </div>
        
        <div className="form-field">
          <label>Departure Date & Time:</label>
          <input
            type="datetime-local"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label>Duration:</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="1">1 hour</option>
            <option value="2">2 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
            <option value="5">5 hours</option>
            <option value="6">6 hours</option>
            <option value="7">7 hours</option>
            <option value="8">8 hours</option>
            <option value="9">9 hours</option>
            <option value="10">10 hours</option>
            <option value="12">12 hours</option>
            <option value="24">24 hours</option>
            <option value="48">48 hours</option>
          </select>
        </div>
        
        <button type="submit" className="submit-btn">Submit Request</button>
      </form>
    </div>
  );
}

export default GatepassForm;