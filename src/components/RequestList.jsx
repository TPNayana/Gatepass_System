import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { QRCodeSVG } from 'qrcode.react';
import './components.css';

function RequestList() {
  const [requests, setRequests] = useState([]);
// Fetch requests from Firestore in real-time
  useEffect(() => {
    const q = query(collection(db, "gatepassRequests"), orderBy("requestTimestamp", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const requestsData = [];
      querySnapshot.forEach((doc) => {
        requestsData.push({ id: doc.id, ...doc.data() });
      });
      setRequests(requestsData);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="card">
      <h2>Requests</h2>
      {requests.length === 0 ? (
        <p>No requests submitted yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Pass</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.requestTimestamp?.toDate().toLocaleDateString()}</td>
                  <td>{req.studentId}</td>
                  <td>{req.destination}</td>
                  <td>
                    <span className={`status-badge status-${req.status.toLowerCase()}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    {req.status === 'Approved' && (
                      <QRCodeSVG value={req.id} size={48} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RequestList;