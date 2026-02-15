const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return transporter;
}

async function sendBookingConfirmationToCustomer({ to, packageName, bookingReference, travelDate, totalPeople, supportContact }) {
  const transport = getTransporter();
  const html = `
    <h2>Booking Confirmation – ${packageName}</h2>
    <p>Thank you for your booking.</p>
    <ul>
      <li><strong>Booking Reference:</strong> ${bookingReference}</li>
      <li><strong>Travel Date:</strong> ${travelDate}</li>
      <li><strong>Total People:</strong> ${totalPeople}</li>
    </ul>
    <p>Support: ${supportContact || process.env.ADMIN_EMAIL || 'N/A'}</p>
  `;
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject: `Booking Confirmation – ${packageName}`,
    html,
  });
}

async function sendNewBookingAlertToAdmin({ customerName, phone, packageName, travelDate, totalPeople, bookingReference }) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
  if (!adminEmail) return;
  const transport = getTransporter();
  const html = `
    <h2>New Booking Alert</h2>
    <ul>
      <li><strong>Customer:</strong> ${customerName}</li>
      <li><strong>Phone:</strong> ${phone || 'N/A'}</li>
      <li><strong>Package:</strong> ${packageName}</li>
      <li><strong>Travel Date:</strong> ${travelDate}</li>
      <li><strong>Total People:</strong> ${totalPeople}</li>
      <li><strong>Booking Reference:</strong> ${bookingReference}</li>
    </ul>
  `;
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: adminEmail,
    subject: 'New Booking Alert',
    html,
  });
}

module.exports = {
  sendBookingConfirmationToCustomer,
  sendNewBookingAlertToAdmin,
};
