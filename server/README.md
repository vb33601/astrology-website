# Jyotish Seva - SMTP Email Server

Open-source SMTP email server for Jyotish Seva astrology consultancy. This server handles sending consultation request emails to all four team members.

## Team Members

| Name | Role | Email |
|------|------|-------|
| Dr. Ramadevi A | Lead Astrologer & Founder | rama.rao.devi@gmail.com |
| Vikas S Bhardwaj | Senior Director - Product Strategy | vikas24@gmail.com |
| Vaibhav S Bhardwaj | Product Implementation Lead | vb33601@outlook.com |
| Seshagiri Rao | Finance & Operations Advisor | snsrao@gmail.com |

## Features

- ✅ Sends HTML consultation request emails to all 4 team members
- ✅ Supports multiple SMTP providers (Gmail, Outlook, Yahoo, custom SMTP)
- ✅ REST API endpoint for consultation form submissions
- ✅ Health check endpoint for monitoring
- ✅ Test email endpoint for SMTP verification
- ✅ Beautiful HTML email templates
- ✅ CORS enabled for frontend integration

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

Create a `.env` file in the server directory:

```env
# SMTP Configuration (Choose one based on your provider)

# Option 1: Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=rama.rao.devi@gmail.com
SMTP_PASS=your_gmail_app_password

# Option 2: Outlook SMTP  
# SMTP_HOST=smtp-mail.outlook.com
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=your-email@outlook.com
# SMTP_PASS=your_password

# Option 3: Custom/Open Source SMTP (Postfix, Sendmail, etc.)
# SMTP_HOST=your-smtp-server.com
# SMTP_PORT=587
# SMTP_SECURE=true
# SMTP_USER=your-username
# SMTP_PASS=your-password

# Server Port
PORT=3001
```

### Gmail Setup Instructions

1. Go to https://myaccount.google.com/apppasswords
2. Sign in with the Google account (rama.rao.devi@gmail.com)
3. Select "Mail" and device name
4. Copy the generated 16-character app password
5. Use this as `SMTP_PASS` (not your regular Gmail password)

### Outlook Setup Instructions

1. Go to https://account.live.com/proofs/Manage
2. Enable "Two-step verification"
3. Generate an app password
4. Use this as `SMTP_PASS`

### Self-Hosted SMTP (Postfix/Sendmail)

If you have your own SMTP server:

```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=true
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your-smtp-password
```

## Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on http://localhost:3001

## API Endpoints

### 1. Health Check
```http
GET /api/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Send Consultation Request
```http
POST /api/send-consultation
Content-Type: application/json
```

Request Body:
```json
{
  "name": "Client Name",
  "email": "client@example.com",
  "phone": "+91 98765 43210",
  "birthDate": "1990-01-01",
  "birthTime": "10:30",
  "birthPlace": "Mumbai, Maharashtra",
  "concern": "Career/Job Confusion",
  "message": "Additional details here..."
}
```

Response:
```json
{
  "success": true,
  "message": "Consultation request sent to all team members",
  "recipients": ["rama.rao.devi@gmail.com", "vikas24@gmail.com", "vb33601@outlook.com", "snsrao@gmail.com"],
  "messageIds": ["<message-id-1>", "<message-id-2>", "<message-id-3>", "<message-id-4>"]
}
```

### 3. Test SMTP Configuration
```http
POST /api/test-email
```

Sends a test email to verify SMTP configuration is working.

Response:
```json
{
  "success": true,
  "message": "Test email sent successfully",
  "messageId": "<message-id>"
}
```

## Testing

Test the SMTP configuration:

```bash
curl -X POST http://localhost:3001/api/test-email
```

Test sending a consultation:

```bash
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
    "message": "This is a test consultation request"
  }'
```

## Deployment

### Deploy with PM2 (Production)

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start server.js --name "jyotish-smtp"

# Save PM2 config
pm2 save
pm2 startup
```

### Deploy to Vercel/Netlify Functions

For serverless deployment, wrap the Express app in a serverless function.

### Using Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t jyotish-smtp .
docker run -p 3001:3001 --env-file .env jyotish-smtp
```

## Troubleshooting

### Gmail Authentication Failed

- Use App Password, not regular password
- Enable "Less secure app access" (deprecated) or use App Passwords
- Check if 2FA is enabled (required for App Passwords)

### Connection Timeout

- Check firewall settings (port 587 must be open)
- Verify SMTP_HOST is correct
- Try alternative ports: 465 (SSL) or 25 (non-secure)

### Emails Going to Spam

- Add SPF record in DNS
- Configure DKIM signing
- Use a custom domain email (noreply@jyotishseva.com)

## Security

- Never commit `.env` file
- Use App Passwords instead of main passwords
- Enable CORS only for your domain
- Use HTTPS in production
- Consider rate limiting for API endpoints

## License

MIT License - Open Source SMTP Server for Jyotish Seva
