const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Team members email configuration
const TEAM_MEMBERS = [
  { name: 'Dr. Ramadevi A', email: 'rama.rao.devi@gmail.com' },
  { name: 'Vikas S Bhardwaj', email: 'vikas24@gmail.com' },
  { name: 'Vaibhav S Bhardwaj', email: 'vb33601@outlook.com' },
  { name: 'Seshagiri Rao', email: 'snsrao@gmail.com' }
];

// Email validation function
function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  // RFC 5322 compliant email regex (simplified but effective)
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email.trim());
}

// Global ethereal account for testing
let etherealAccount = null;

// Create Ethereal test account (for testing without real credentials)
async function createEtherealAccount() {
  if (!etherealAccount) {
    console.log('Creating Ethereal.email test account...');
    etherealAccount = await nodemailer.createTestAccount();
    console.log('Ethereal test account created:');
    console.log('  User:', etherealAccount.user);
    console.log('  Web interface: https://ethereal.email/login');
  }
  return etherealAccount;
}

// Create SMTP transporter
// This can be configured with any SMTP server (Gmail, Outlook, Ethereal for testing, etc.)
const createTransporter = async () => {
  // Option 1: Use Ethereal.email for testing (when SMTP_HOST is 'ethereal' or not configured with valid credentials)
  if (!process.env.SMTP_PASS || process.env.SMTP_PASS === 'your_app_password_here' || process.env.SMTP_HOST === 'ethereal') {
    const testAccount = await createEtherealAccount();
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
  }

  // Option 2: Gmail SMTP (requires app password)
  if (process.env.SMTP_HOST === 'smtp.gmail.com') {
    return nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Option 3: Outlook/Hotmail SMTP
  if (process.env.SMTP_HOST === 'smtp-mail.outlook.com') {
    return nodemailer.createTransport({
      host: 'smtp-mail.outlook.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Option 4: Custom/Open Source SMTP Server (Postfix, Sendmail, etc.)
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'localhost',
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    tls: {
      rejectUnauthorized: false // Allow self-signed certificates for open-source SMTP
    }
  });
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// SMTP configuration check endpoint
app.get('/api/smtp-config', (req, res) => {
  const isTestMode = !process.env.SMTP_PASS ||
                     process.env.SMTP_PASS === 'your_app_password_here' ||
                     process.env.SMTP_HOST === 'ethereal';

  res.json({
    mode: isTestMode ? 'test' : 'production',
    host: process.env.SMTP_HOST || 'ethereal (auto)',
    port: process.env.SMTP_PORT || 587,
    user: process.env.SMTP_USER || 'not configured',
    team_members: TEAM_MEMBERS,
    note: isTestMode
      ? 'TEST MODE: Emails go to Ethereal test inbox (not real addresses). Set SMTP_PASS to a real password for production.'
      : 'PRODUCTION MODE: Emails will be sent to real addresses'
  });
});

// Send consultation request email
app.post('/api/send-consultation', async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      birthDate,
      birthTime,
      birthPlace,
      concern,
      message
    } = req.body;

    // Validate required fields
    if (!name || !phone || !birthDate || !birthPlace || !concern) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const transporter = await createTransporter();

    // Format the email content
    const emailContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border: 1px solid #e0e0e0; }
    .field { margin-bottom: 15px; }
    .label { font-weight: bold; color: #667eea; }
    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    .divider { border-top: 2px solid #667eea; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🙏 New Consultation Request</h1>
      <p>Jyotish Seva - Jyotish Consultancy</p>
    </div>
    
    <div class="content">
      <h2>Client Information</h2>
      
      <div class="field">
        <span class="label">Name:</span> ${name}
      </div>
      
      <div class="field">
        <span class="label">Email:</span> ${email || 'Not provided'}
      </div>
      
      <div class="field">
        <span class="label">Phone/WhatsApp:</span> ${phone}
      </div>
      
      <div class="divider"></div>
      
      <h2>Birth Details</h2>
      
      <div class="field">
        <span class="label">Date of Birth:</span> ${birthDate}
      </div>
      
      <div class="field">
        <span class="label">Time of Birth:</span> ${birthTime || 'Not provided'}
      </div>
      
      <div class="field">
        <span class="label">Place of Birth:</span> ${birthPlace}
      </div>
      
      <div class="divider"></div>
      
      <h2>Consultation Details</h2>
      
      <div class="field">
        <span class="label">Primary Concern:</span> ${concern}
      </div>
      
      <div class="field">
        <span class="label">Additional Details:</span><br>
        ${message || 'No additional details provided'}
      </div>
      
      <div class="divider"></div>
      
      <p style="background: #fff3cd; padding: 10px; border-radius: 4px; border-left: 4px solid #ffc107;">
        <strong>⚠️ Action Required:</strong> Please review this consultation request and respond to the client within 24-48 hours.
      </p>
    </div>
    
    <div class="footer">
      <p>This email was sent automatically from Jyotish Seva website.</p>
      <p>Team Members: Dr. Ramadevi A, Vikas S Bhardwaj, Vaibhav S Bhardwaj, Seshagiri Rao</p>
    </div>
  </div>
</body>
</html>`;

    // Email subject
    const subject = `🙏 New Consultation Request: ${concern} - ${name}`;

    // Send to all team members
    const sendPromises = TEAM_MEMBERS.map(member => {
      const mailOptions = {
        from: `"Jyotish Seva" <${process.env.SMTP_USER}>`,
        to: member.email,
        subject: subject,
        html: emailContent,
        replyTo: email || phone // Allow replying to client
      };

      return transporter.sendMail(mailOptions);
    });

    // Wait for all emails to be sent
    const results = await Promise.all(sendPromises);

    console.log('Emails sent successfully to all team members:',
      results.map(r => r.messageId)
    );

    // Generate preview URLs if using Ethereal
    const previewUrls = results.map(r => nodemailer.getTestMessageUrl(r)).filter(Boolean);
    if (previewUrls.length > 0) {
      console.log('Email preview URLs:', previewUrls);
    }

    // Send confirmation email to user if they provided a valid email
    let userConfirmationResult = null;
    if (isValidEmail(email)) {
      console.log(`Valid email provided (${email}), sending confirmation to user...`);

      const userEmailContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 20px; border: 1px solid #e0e0e0; }
    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    .highlight { background: #e8f5e9; padding: 15px; border-radius: 8px; border-left: 4px solid #4caf50; margin: 15px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🙏 Thank You for Your Consultation Request</h1>
      <p>Jyotish Seva - Jyotish Consultancy</p>
    </div>

    <div class="content">
      <p>Dear ${name},</p>

      <p>Thank you for reaching out to Jyotish Seva. We have received your consultation request and our team has been notified.</p>

      <div class="highlight">
        <strong>📋 Your Request Summary:</strong><br>
        <strong>Concern:</strong> ${concern}<br>
        <strong>Submitted on:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
      </div>

      <p><strong>What happens next?</strong></p>
      <ul>
        <li>Dr. Ramadevi will personally review your birth chart and concerns</li>
        <li>You will receive a response within 24-48 hours</li>
        <li>We may contact you via phone/WhatsApp at ${phone} for scheduling</li>
      </ul>

      <p>If you have any urgent questions, please feel free to WhatsApp us directly at <strong>+91 73496 29856</strong>.</p>

      <p>With blessings,<br>
      <strong>Team Jyotish Seva</strong><br>
      Dr. Ramadevi A & Team</p>
    </div>

    <div class="footer">
      <p>This is an automated confirmation email. Please do not reply to this email.</p>
      <p>For queries, contact us at rama.rao.devi@gmail.com or +91 73496 29856</p>
    </div>
  </div>
</body>
</html>`;

      const userMailOptions = {
        from: `"Jyotish Seva" <${process.env.SMTP_USER}>`,
        to: email.trim(),
        subject: `🙏 Consultation Request Received - ${concern}`,
        html: userEmailContent
      };

      try {
        userConfirmationResult = await transporter.sendMail(userMailOptions);
        console.log('User confirmation email sent:', userConfirmationResult.messageId);
      } catch (userEmailError) {
        console.error('Failed to send user confirmation email:', userEmailError.message);
        // Don't fail the whole request if user confirmation fails
      }
    } else {
      console.log(`No valid email provided (${email}), skipping user confirmation.`);
    }

    res.json({
      success: true,
      message: 'Consultation request sent to all team members' + (userConfirmationResult ? ' and confirmation sent to user' : ''),
      recipients: TEAM_MEMBERS.map(m => m.email),
      userNotified: !!userConfirmationResult,
      userEmail: userConfirmationResult ? email : null,
      messageIds: results.map(r => r.messageId),
      userMessageId: userConfirmationResult ? userConfirmationResult.messageId : null,
      previewUrls: previewUrls,
      mode: (!process.env.SMTP_PASS || process.env.SMTP_PASS === 'your_app_password_here') ? 'test' : 'production'
    });

  } catch (error) {
    console.error('Error sending consultation email:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send email',
      details: error.message
    });
  }
});

// Simple test email endpoint
app.post('/api/test-email', async (req, res) => {
  try {
    const transporter = await createTransporter();

    // Verify SMTP connection
    await transporter.verify();

    const testEmail = process.env.SMTP_USER || (etherealAccount ? etherealAccount.user : 'test@example.com');

    const info = await transporter.sendMail({
      from: `"Jyotish Seva Test" <${testEmail}>`,
      to: TEAM_MEMBERS[0].email,
      subject: 'SMTP Test Email',
      text: 'This is a test email to verify SMTP configuration is working.',
      html: '<h2>SMTP Test</h2><p>This is a test email to verify SMTP configuration is working for Jyotish Seva consultation requests.</p>'
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);

    res.json({
      success: true,
      message: 'Test email sent successfully',
      messageId: info.messageId,
      previewUrl: previewUrl,
      mode: (!process.env.SMTP_PASS || process.env.SMTP_PASS === 'your_app_password_here') ? 'test' : 'production'
    });
  } catch (error) {
    console.error('SMTP Test Error:', error);
    res.status(500).json({
      success: false,
      error: 'SMTP test failed',
      details: error.message
    });
  }
});

// Direct test email to specific address (for testing delivery to real inboxes)
app.post('/api/test-email-direct', async (req, res) => {
  try {
    const { to, subject, text, html } = req.body;

    if (!to) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: to (recipient email address)'
      });
    }

    const transporter = await createTransporter();

    // Verify SMTP connection
    await transporter.verify();

    const testEmail = process.env.SMTP_USER || (etherealAccount ? etherealAccount.user : 'test@example.com');

    const info = await transporter.sendMail({
      from: `"Jyotish Seva" <${testEmail}>`,
      to: to,
      subject: subject || 'Jyotish Seva - Direct Test Email',
      text: text || 'This is a direct test email from Jyotish Seva.',
      html: html || `<h2>🙏 Jyotish Seva Test</h2>
        <p>This is a test email sent directly to: ${to}</p>
        <p>If you received this, the email configuration is working correctly!</p>
        <hr>
        <p><strong>Test Time:</strong> ${new Date().toISOString()}</p>
        <p><strong>Server:</strong> ${process.env.SMTP_HOST || 'ethereal'}</p>`
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);

    res.json({
      success: true,
      message: `Test email sent to ${to}`,
      recipient: to,
      messageId: info.messageId,
      previewUrl: previewUrl,
      mode: (!process.env.SMTP_PASS || process.env.SMTP_PASS === 'your_app_password_here') ? 'test' : 'production',
      note: previewUrl ? 'Ethereal mode: Email captured in test inbox (not delivered to real address)' : 'Production mode: Email sent to real inbox'
    });
  } catch (error) {
    console.error('Direct Test Email Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send test email',
      details: error.message
    });
  }
});

// Start server - bind to 0.0.0.0 to expose to network
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║              JYOTISH SEVA SMTP SERVER                      ║
╠════════════════════════════════════════════════════════════╣
║  Server running on: http://0.0.0.0:${PORT}                ║
║  Health check: http://<your-ip>:${PORT}/api/health         ║
╠════════════════════════════════════════════════════════════╣
║  Team Members configured:                                  ║
║  • Dr. Ramadevi A - rama.rao.devi@gmail.com                ║
║  • Vikas S Bhardwaj - vikas24@gmail.com                    ║
║  • Vaibhav S Bhardwaj - vb33601@outlook.com                ║
║  • Seshagiri Rao - snsrao@gmail.com                        ║
╠════════════════════════════════════════════════════════════╣
║  SMTP Configuration:                                       ║
║  Host: ${process.env.SMTP_HOST || 'Not configured'}        
║  Port: ${process.env.SMTP_PORT || '587'}                     
║  User: ${process.env.SMTP_USER || 'Not configured'}        
╚════════════════════════════════════════════════════════════╝
  `);
});
