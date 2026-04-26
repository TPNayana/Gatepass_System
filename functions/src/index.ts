// functions/src/index.ts

import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { onRequest } from "firebase-functions/v2/https"; // <-- ADD THIS LINE
import { setGlobalOptions } from "firebase-functions/v2";
import * as logger from "firebase-functions/logger";
import * as admin from "firebase-admin";
import sgMail from "@sendgrid/mail";
import { defineString } from "firebase-functions/params";

// Initialize Firebase
admin.initializeApp();
const db = admin.firestore(); // <-- ADD THIS LINE
const sendgridKey = defineString("SENDGRID_KEY");

// Set the region for all functions
setGlobalOptions({ region: "asia-south1" });


// FUNCTION 1: Triggers when a new request is created (UPDATED VERSION)
export const ongatepassrequestcreate = onDocumentCreated("gatepassRequests/{requestId}", async (event) => {
  sgMail.setApiKey(sendgridKey.value());

  const snapshot = event.data;
  if (!snapshot) {
    logger.log("No data associated with the event");
    return;
  }
  
  const requestData = snapshot.data();
  const requestId = event.params.requestId;
  
  // --- START OF NEW CODE ---
  // Construct the base URL for our approval function
  // Format: https://<region>-<project-id>.cloudfunctions.net/<functionName>
  const baseUrl = `https://asia-south1-gatepass-system-3a410.cloudfunctions.net/handleApproval`;
  
  // Create unique URLs for approving and rejecting
  const approveUrl = `${baseUrl}?id=${requestId}&action=approve`;
  const rejectUrl = `${baseUrl}?id=${requestId}&action=reject`;
  // --- END OF NEW CODE ---


  const msg = {
    to: "tpnayana5@gmail.com", //  USE YOUR TEST EMAIL
    from: "tpnayana17@gmail.com", // USE YOUR VERIFIED SENDER
    subject: `Gatepass Request for ${requestData.studentId}`,
    // --- UPDATED HTML ---
    html: `
      <p>Hello,</p>
      <p>A new gatepass request has been submitted with the following details:</p>
      <ul>
        <li><strong>Destination:</strong> ${requestData.destination}</li>
        <li><strong>Purpose:</strong> ${requestData.purpose}</li>
        <li><strong>Departure:</strong> ${requestData.departureTime.toDate().toLocaleString()}</li>
        <li><strong>Duration:</strong> ${requestData.durationHours} hours</li>
      </ul>
      <h3>Please click one of the links below to respond:</h3>
      <p>
        <a href="${approveUrl}" style="background-color: #4CAF50; color: white; padding: 15px 25px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px; margin: 4px 2px; cursor: pointer;">APPROVE</a>
      </p>
      <p>
        <a href="${rejectUrl}" style="background-color: #f44336; color: white; padding: 15px 25px; text-align: center; text-decoration: none; display: inline-block; font-size: 16px; margin: 4px 2px; cursor: pointer;">REJECT</a>
      </p>
      <p>Thank you,</p>
      <p>Gatepass System</p>
    `,
  };

  try {
    await sgMail.send(msg);
    logger.info(`Email sent successfully to ${msg.to} with action links.`);
  } catch (error) {
    logger.error("Error sending email:", error);
  }

  return;
});


// =====================================================================================
// NEW FUNCTION 2: Triggers when a parent clicks an approval link
// =====================================================================================
export const handleApproval = onRequest(async (req, res) => {
  // Get the request ID and action ('approve' or 'reject') from the URL
  const requestId = req.query.id as string;
  const action = req.query.action as string;

  if (!requestId || !action) {
    res.status(400).send("Missing parameters. Please check the link.");
    return;
  }

  let newStatus = "";
  if (action === "approve") {
    newStatus = "Approved";
  } else if (action === "reject") {
    newStatus = "Rejected";
  } else {
    res.status(400).send("Invalid action.");
    return;
  }

  try {
    // Find the document in Firestore and update its status
    const requestRef = db.collection("gatepassRequests").doc(requestId);
    await requestRef.update({ status: newStatus });
    
    // Show a confirmation message to the parent
    res.send(`<h1>Thank you!</h1><p>The request has been successfully ${newStatus}.</p>`);
  } catch (error) {
    logger.error("Error updating document:", error);
    res.status(500).send("An error occurred while processing your request.");
  }
});