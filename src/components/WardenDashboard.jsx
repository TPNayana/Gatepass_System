import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import './components.css';

function WardenDashboard() {
  const [requests, setRequests] = useState([]);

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

  const handleOverride = async (requestId, newStatus) => {
    const requestRef = doc(db, "gatepassRequests", requestId);
    try {
      await updateDoc(requestRef, {
        status: newStatus
      });
      console.log(`Request ${requestId} has been ${newStatus} by warden.`);
    } catch (error) {
      console.error("Error updating document: ", error);
      alert("Failed to update status.");
    }
  };

  return (
    <div className="card">
      <h2>All Gatepass Requests</h2>
      {requests.length === 0 ? (
        <p>No requests submitted yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Requested On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.studentId}</td>
                  <td>{req.destination}</td>
                  <td>
                    <span className={`status-badge status-${req.status.toLowerCase()}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>{req.requestTimestamp?.toDate().toLocaleString()}</td>
                  <td>
                    {req.status === 'Pending' && (
                      <div className="action-buttons">
                        <button onClick={() => handleOverride(req.id, 'Approved')} className="action-btn approve-btn">Approve</button>
                        <button onClick={() => handleOverride(req.id, 'Rejected')} className="action-btn reject-btn">Reject</button>
                      </div>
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

export default WardenDashboard;