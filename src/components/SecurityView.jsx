import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import './components.css';

function SecurityView() {
  const [activePasses, setActivePasses] = useState([]);
  // Fetch approved and checked-out passes from Firestore in real-time
  useEffect(() => {
    const q = query(
      collection(db, "gatepassRequests"), 
      where('status', 'in', ['Approved', 'Checked-Out'])
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const passesData = [];
      querySnapshot.forEach((doc) => {
        passesData.push({ id: doc.id, ...doc.data() });
      });
      setActivePasses(passesData);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="card">
      <h2>Active & Approved Gatepasses</h2>
      {activePasses.length === 0 ? (
        <p>There are currently no students with active passes.</p>
      ) : (
        <div className="table-wrapper">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Departure Time</th>
              </tr>
            </thead>
            <tbody>
              {activePasses.map((pass) => (
                <tr key={pass.id}>
                  <td style={{ padding: '8px' }}>{pass.studentId}</td>
                  <td style={{ padding: '8px' }}>{pass.destination}</td>
                  <td>
                    <span className={`status-badge status-${pass.status.toLowerCase()}`}>
                      {pass.status}
                    </span>
                  </td>
                  <td style={{ padding: '8px' }}>{pass.departureTime?.toDate().toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SecurityView;