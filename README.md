# Jyotish Seva - Vedic Astrology Consultancy Platform

A complete full-stack astrology consultancy platform featuring Dr. Ramadevi A and team. Built with React, TypeScript, Tailwind CSS, and open-source SMTP server using Nodemailer.

![Jyotish Seva](https://img.shields.io/badge/Jyotish-Seva-purple)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Express](https://img.shields.io/badge/Express-5.0-green)
![Nodemailer](https://img.shields.io/badge/Nodemailer-Open%20Source-orange)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Team Members](#team-members)
- [Quick Start](#quick-start)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [SMTP Configuration](#smtp-configuration)
- [Deployment](#deployment)
- [Environment Variables](#environment-variables)

## 🌟 Overview

Jyotish Seva is a modern astrology consultancy platform that connects clients with Dr. Ramadevi A, a Ph.D. in Astrology with 5-10 years of experience. When clients submit consultation requests, all four team members receive email notifications via an open-source SMTP server.

### Website Sections

1. **Hero** - Introduction to Dr. Ramadevi and services
2. **Zodiac** - 12 zodiac sign information
3. **Services** - Consultation offerings (Health, Career, Relationships, Finance)
4. **About** - Dr. Ramadevi's story and qualifications
5. **Team** - All four team members with their details
6. **Contact** - Consultation form with SMTP email notifications

## ✨ Features

### Frontend
- ✅ Responsive design with Tailwind CSS
- ✅ Interactive zodiac sign explorer
- ✅ Service pricing in Indian Rupees (₹)
- ✅ Team showcase section
- ✅ Consultation form with birth details
- ✅ Beautiful animations and effects

### Backend (Open Source SMTP)
- ✅ REST API for email sending
- ✅ Sends to all 4 team members simultaneously
- ✅ Beautiful HTML email templates
- ✅ Multiple SMTP provider support
- ✅ Health check endpoint
- ✅ Test email functionality

## 🏗️ Architecture

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   React App     │──────▶  Express API     │──────▶   SMTP Server   │
│  (Frontend)     │      │  (Backend)       │      │ (Gmail/Outlook/│
│                 │      │  Nodemailer      │      │  Custom/Postfix)│
└─────────────────┘      └──────────────────┘      └─────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │  Team Emails     │
                       │  • Dr. Ramadevi  │
                       │  • Vikas         │
                       │  • Vaibhav       │
                       │  • Seshagiri     │
                       └──────────────────┘
```

## 👥 Team Members

| Name | Role | Experience | Email | Phone |
|------|------|------------|-------|-------|
| **Dr. Ramadevi A** | Lead Astrologer & Founder | Ph.D. in Astrology, 5-10 years | rama.rao.devi@gmail.com | +91 7349629856 |
| **Vikas S Bhardwaj** | Senior Director - Product Strategy | Senior Director at Meta, 15-20 years in AI/ML/DL | vikas24@gmail.com | +1 6505129789 |
| **Vaibhav S Bhardwaj** | Product Implementation Lead | Full Stack Developer, 4-5 years | vb33601@outlook.com | +91 9958048761 |
| **Seshagiri Rao** | Finance & Operations Advisor | Retired Globacom (Nigeria), 15-20 years in Finance/Mobile Money | snsrao@gmail.com | +91 9560029519 |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git
- SMTP credentials (Gmail, Outlook, or custom SMTP)

### Option 1: One-Command Production Start (Recommended for 24/7 Operation)

Run both frontend and backend together in the background (survives Ctrl+C, auto-restarts on crash):

```bash
# Single command to start everything
npm start

# Or use the shell script
./start-production.sh
```

**Access your site:**
- Frontend: http://localhost:4173
- Backend API: http://localhost:3001

**Manage the running services:**
```bash
# Check status
npm run status

# View logs
npm run logs              # All logs
npm run logs:backend      # Backend only
npm run logs:frontend     # Frontend only

# Monitor with interactive UI
npm run monitor

# Stop services
npm run stop

# Restart services
npm run restart

# Setup auto-start on system boot
npm run setup-production
```

### Option 2: Development Mode (Manual Control)

Terminal 1 - Backend:
```bash
cd server && node server.js
```

Terminal 2 - Frontend:
```bash
npm run dev
```

### 1. Clone and Install

```bash
# Navigate to project
cd ~/projects/astrology-website

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Configure Backend (Required for Email)

```bash
cd server

# Copy example env file
cp .env.example .env

# Edit .env with your SMTP credentials
nano .env
```

### 3. Start the Backend Server

```bash
cd server
npm start

# Server will run on http://localhost:3001
```

### 4. Start the Frontend (New Terminal)

```bash
# From project root
npm run dev

# Frontend will run on http://localhost:5173
```

### 5. Test the Setup

1. Open http://localhost:5173
2. Fill out the consultation form
3. Submit the form
4. Check all 4 team members' email inboxes

## 🖥️ Frontend Setup

### Build for Production

```bash
npm run build

# Output will be in dist/ folder
```

### Frontend Environment Variables

Create `frontend/.env`:

```env
# API URL for production
VITE_API_URL=https://your-backend-server.com
```

## ⚙️ Backend Setup

### SMTP Configuration Options

#### Option 1: Gmail (Recommended)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=rama.rao.devi@gmail.com
SMTP_PASS=your_gmail_app_password
```

**Get Gmail App Password:**
1. Go to https://myaccount.google.com/apppasswords
2. Sign in with rama.rao.devi@gmail.com
3. Select "Mail" and device name
4. Copy the 16-character password

#### Option 2: Outlook
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=vb33601@outlook.com
SMTP_PASS=your_app_password
```

#### Option 3: Self-Hosted SMTP (Postfix, Sendmail, Exim)
```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=true
SMTP_USER=your-username
SMTP_PASS=your-password
```

### Test Backend

```bash
cd server

# Run tests
curl -X POST http://localhost:3001/api/test-email

# Test consultation endpoint
curl -X POST http://localhost:3001/api/send-consultation \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Client",
    "email": "test@example.com",
    "phone": "+91 98765 43210",
    "birthDate": "1990-01-01",
    "birthTime": "10:30",
    "birthPlace": "Mumbai",
    "concern": "Career Guidance",
    "message": "Test message"
  }'
```

## 📧 SMTP Configuration Guide

### Using Gmail (Free, 500 emails/day)

**Pros:**
- Free tier available
- Reliable delivery
- Easy setup

**Cons:**
- Requires App Password
- Limited to 500 emails/day
- Can go to spam initially

**Setup:**
1. Enable 2-Step Verification on Gmail
2. Generate App Password at https://myaccount.google.com/apppasswords
3. Use App Password in SMTP_PASS (not your regular password)

### Using Outlook/Hotmail (Free, 300 emails/day)

**Setup:**
1. Enable Two-step verification
2. Generate App Password
3. Configure with smtp-mail.outlook.com

### Using Self-Hosted Postfix (Unlimited, Full Control)

**For advanced users with VPS/server:**

```bash
# Install Postfix on Ubuntu/Debian
sudo apt-get install postfix

# Configure main.cf
sudo nano /etc/postfix/main.cf

# Add your settings
myhostname = mail.jyotishseva.com
mydomain = jyotishseva.com
myorigin = $mydomain
inet_interfaces = all
inet_protocols = ipv4
mydestination = $myhostname, localhost.$mydomain, localhost, $mydomain
mynetworks = 127.0.0.0/8
home_mailbox = Maildir/

# Restart Postfix
sudo systemctl restart postfix
```

**Pros:**
- Unlimited emails
- Full control
- Custom domain emails

**Cons:**
- Requires technical setup
- Need to manage IP reputation
- SPF/DKIM configuration needed

### Using Resend (Free tier: 3000 emails/month)

Modern email API for developers:

```env
SMTP_HOST=smtp.resend.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=resend
SMTP_PASS=your_resend_api_key
```

### Using Amazon SES (Cheap, 62,000 emails/month free from EC2)

```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_ses_username
SMTP_PASS=your_ses_password
```

## 🌍 Deployment

### Deploy Frontend (Vercel/Netlify)

```bash
# Build
npm run build

# Deploy to Vercel
npx vercel dist/

# Or deploy to Netlify
npx netlify deploy --dir=dist --prod
```

### Deploy Backend (VPS/Cloud)

```bash
cd server

# Using PM2 for process management
npm install -g pm2
pm2 start server.js --name "jyotish-smtp"
pm2 save
pm2 startup

# Or using Docker
docker build -t jyotish-smtp .
docker run -d -p 3001:3001 --env-file .env jyotish-smtp
```

### Full Stack Deployment

**Recommended Setup:**
1. Deploy frontend to Vercel/Netlify
2. Deploy backend to Railway/Render/DigitalOcean
3. Set `VITE_API_URL` to backend URL
4. Configure CORS in backend to allow frontend domain

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001  # Backend API URL
```

### Backend (server/.env)
```env
# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=rama.rao.devi@gmail.com
SMTP_PASS=your_app_password

# Server
PORT=3001
```

## 📝 API Reference

### POST /api/send-consultation

Sends consultation request to all 4 team members.

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (optional)",
  "phone": "string (required)",
  "birthDate": "YYYY-MM-DD (required)",
  "birthTime": "HH:MM (optional)",
  "birthPlace": "string (required)",
  "concern": "string (required)",
  "message": "string (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Consultation request sent to all team members",
  "recipients": ["rama.rao.devi@gmail.com", "vikas24@gmail.com", ...],
  "messageIds": ["<id1>", "<id2>", "<id3>", "<id4>"]
}
```

## 🛠️ Troubleshooting

### Emails Not Sending

1. Check backend is running: `curl http://localhost:3001/api/health`
2. Verify SMTP credentials in `.env`
3. Test SMTP: `curl -X POST http://localhost:3001/api/test-email`
4. Check firewall settings (port 587)

### Frontend Can't Reach Backend

1. Ensure CORS is enabled in backend
2. Check `VITE_API_URL` points to correct backend URL
3. For local dev, use `http://localhost:3001`

### Emails Going to Spam

1. Use authenticated SMTP (not open relays)
2. Add SPF record in DNS
3. Set up DKIM signing
4. Use custom domain (noreply@jyotishseva.com)

## 📄 License

MIT License - Open Source Project

## 🙏 Support

For questions or support, contact the team:
- Dr. Ramadevi A: rama.rao.devi@gmail.com
- Technical Support: vb33601@outlook.com

---

Made with ❤️ and cosmic blessings 🙏 by the Jyotish Seva Team
