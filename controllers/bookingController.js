const { Resend } = require("resend");

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// ================================
// BUILD EMAIL HTML TEMPLATE
// ================================

const buildEmailHTML = (data) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Booking Inquiry</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f0e6;
      padding: 20px;
    }
    .email-wrapper {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    /* Header */
    .header {
      background: linear-gradient(135deg, #1E5631, #2E7D32);
      color: white;
      padding: 35px 30px;
      text-align: center;
    }
    .header .logo-text {
      font-size: 1.8rem;
      font-weight: 700;
      margin: 0;
      color: white;
      letter-spacing: -0.5px;
    }
    .header .subtitle {
      color: #D4A017;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-top: 8px;
      display: block;
      font-weight: 600;
    }

    /* Body */
    .body {
      padding: 35px 30px;
    }
    .greeting {
      color: #444;
      font-size: 1rem;
      margin-bottom: 25px;
      line-height: 1.7;
      background: #faf7f2;
      padding: 15px 20px;
      border-radius: 10px;
      border-left: 3px solid #D4A017;
    }
    .greeting strong {
      color: #1E5631;
    }

    /* Sections */
    .section {
      margin-bottom: 25px;
      padding-bottom: 20px;
      border-bottom: 1px solid #e8e4dc;
    }
    .section:last-of-type {
      border-bottom: none;
      margin-bottom: 20px;
      padding-bottom: 0;
    }
    .section-title {
      color: #1E5631;
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 15px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .section-icon {
      font-size: 1.1rem;
    }

    /* Info Rows */
    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      border-radius: 8px;
      margin-bottom: 2px;
    }
    .info-row:nth-child(odd) {
      background: #fdfdfb;
    }
    .info-label {
      color: #888;
      font-size: 0.88rem;
      font-weight: 400;
    }
    .info-value {
      color: #333;
      font-weight: 600;
      font-size: 0.9rem;
      text-align: right;
    }

    /* Total Section */
    .total-section {
      background: linear-gradient(135deg, #1E5631, #2E7D32);
      color: white;
      padding: 18px 25px;
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 20px;
    }
    .total-label {
      font-size: 1rem;
      font-weight: 500;
    }
    .total-value {
      color: #D4A017;
      font-size: 1.4rem;
      font-weight: 700;
    }

    /* Badges */
    .badge {
      display: inline-block;
      background: rgba(212, 160, 23, 0.12);
      color: #8B6914;
      padding: 5px 14px;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    /* Special Requests */
    .special-requests-box {
      background: #faf7f2;
      padding: 15px 20px;
      border-radius: 10px;
      border-left: 3px solid #D4A017;
      margin-top: 10px;
      color: #555;
      font-size: 0.9rem;
      line-height: 1.7;
    }

    /* Footer */
    .footer {
      text-align: center;
      padding: 25px 30px;
      background: #faf7f2;
      color: #999;
      font-size: 0.78rem;
      border-top: 1px solid #e8e4dc;
    }
    .footer a {
      color: #1E5631;
      text-decoration: none;
      font-weight: 600;
    }
    .footer-links {
      margin-top: 8px;
    }
    .footer-links span {
      margin: 0 8px;
      color: #ccc;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .body {
        padding: 25px 18px;
      }
      .header {
        padding: 25px 20px;
      }
      .header .logo-text {
        font-size: 1.4rem;
      }
      .info-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
      }
      .info-value {
        text-align: left;
      }
    }
  </style>
</head>
<body>
  <div class="email-wrapper">

    <!-- Header -->
    <div class="header">
      <h1 class="logo-text">Indigenous Seeds Village</h1>
      <span class="subtitle">New Booking Inquiry</span>
    </div>

    <!-- Body -->
    <div class="body">
      <div class="greeting">
        <strong>New booking inquiry received!</strong><br>
        A guest has submitted a booking request through the website.
        Please review the details below and respond within <strong>24 hours</strong>.
      </div>

      <!-- Room Selection -->
      <div class="section">
        <div class="section-title">
          <span class="section-icon">🏨</span> Room Selection
        </div>
        <div class="info-row">
          <span class="info-label">Room Type</span>
          <span class="info-value">${data.roomType}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Description</span>
          <span class="info-value">${data.roomDescription}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Rate</span>
          <span class="info-value">${data.roomRate}</span>
        </div>
      </div>

      <!-- Stay Details -->
      <div class="section">
        <div class="section-title">
          <span class="section-icon">📅</span> Stay Details
        </div>
        <div class="info-row">
          <span class="info-label">Check-in Date</span>
          <span class="info-value">${data.checkIn}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Check-out Date</span>
          <span class="info-value">${data.checkOut}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Duration</span>
          <span class="info-value">${data.nights} Night${data.nights !== 1 ? "s" : ""}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Adults</span>
          <span class="info-value">${data.adults}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Children</span>
          <span class="info-value">${data.children}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Total Guests</span>
          <span class="info-value">${data.totalGuests}</span>
        </div>
      </div>

      <!-- Guest Information -->
      <div class="section">
        <div class="section-title">
          <span class="section-icon">👤</span> Guest Information
        </div>
        <div class="info-row">
          <span class="info-label">Full Name</span>
          <span class="info-value">${data.firstName} ${data.lastName}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Email Address</span>
          <span class="info-value">${data.email}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Phone Number</span>
          <span class="info-value">${data.phone}</span>
        </div>
        <div class="info-row">
          <span class="info-label">Country</span>
          <span class="info-value">${data.country}</span>
        </div>
      </div>

      <!-- Source -->
      <div class="info-row" style="margin-bottom: 15px; background: none;">
        <span class="info-label">How They Heard About Us</span>
        <span class="badge">${data.howDidYouHear || "Not specified"}</span>
      </div>

      <!-- Special Requests -->
      ${
        data.specialRequests
          ? `
      <div class="section-title" style="margin-bottom: 8px;">
        <span class="section-icon">📝</span> Special Requests
      </div>
      <div class="special-requests-box">${data.specialRequests}</div>
      `
          : ""
      }

      <!-- Total -->
      <div class="total-section">
        <span class="total-label">Estimated Total</span>
        <span class="total-value">${data.estimatedTotal}</span>
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      <p>This inquiry was submitted via the Indigenous Seeds Village website.</p>
      <div class="footer-links">
        <a href="https://village.seedfoodculturetourism.org">Website</a>
        <span>|</span>
        <a href="mailto:booking@village.seedfoodculturetourism.org">Email Us</a>
      </div>
      <p style="margin-top: 10px; font-size: 0.7rem;">
        © ${new Date().getFullYear()} Indigenous Seeds Village — A Seed Savers Network Kenya Initiative
      </p>
    </div>

  </div>
</body>
</html>
  `.trim();
};

// ================================
// SEND BOOKING INQUIRY
// ================================

const sendBookingInquiry = async (req, res) => {
  try {
    const bookingData = req.body;

    // Basic validation
    const requiredFields = ["email", "firstName", "lastName", "roomType", "checkIn", "checkOut"];
    const missingFields = requiredFields.filter((field) => !bookingData[field]);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(bookingData.email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address format",
      });
    }

    console.log("📧 Sending booking inquiry email...");
    console.log(`   Guest: ${bookingData.firstName} ${bookingData.lastName}`);
    console.log(`   Email: ${bookingData.email}`);
    console.log(`   Room: ${bookingData.roomType}`);
    console.log(`   Dates: ${bookingData.checkIn} to ${bookingData.checkOut}`);

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: [process.env.TO_EMAIL],
      cc: [bookingData.email],
      replyTo: bookingData.email,
      subject: `New Booking Inquiry: ${bookingData.roomType} — ${bookingData.firstName} ${bookingData.lastName}`,
      html: buildEmailHTML(bookingData),
    });

    if (error) {
      console.error("❌ Resend API Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to send email. Please try again later.",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      });
    }

    console.log(`✅ Email sent successfully! ID: ${data?.id}`);
    console.log("");

    return res.status(200).json({
      success: true,
      message: "Booking inquiry sent successfully! We'll respond within 24 hours.",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("❌ Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred. Please try again.",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

module.exports = {
  sendBookingInquiry,
};