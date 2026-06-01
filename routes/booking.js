const express = require("express");
const router = express.Router();
const {
  sendBookingInquiry,
} = require("../controllers/bookingController");

// POST /api/booking/send-inquiry
// Sends a booking inquiry email
router.post("/send-inquiry", sendBookingInquiry);

module.exports = router;