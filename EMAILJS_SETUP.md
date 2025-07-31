# EmailJS Setup Guide

This guide will help you configure EmailJS to handle contact form submissions from your luxury event organizer landing page.

## 🚀 Quick Setup Steps

### 1. Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 2. Add Email Service
1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the authentication steps
5. Note down your **Service ID** (e.g., `service_abc123`)

### 3. Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template structure:

```html
Subject: Event Management Request: {{title}}

A message by {{name}} has been received. Kindly respond at your earliest convenience.

{{name}}
{{time}}

{{eventType}} for {{guestCount}} on {{eventDate}}

{{message}}

{{email}}
{{phone}}
```

4. Save the template and note down your **Template ID** (e.g., `template_xyz789`)

### 4. Get Your Public Key
1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (e.g., `user_def456`)

### 5. Update Configuration
1. Open `src/config/emailjs.js`
2. Replace the placeholder values:

```javascript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_abc123', // Your actual service ID
  TEMPLATE_ID: 'template_xyz789', // Your actual template ID
  PUBLIC_KEY: 'user_def456' // Your actual public key
};
```

## 📧 Email Template Variables

The form sends these variables to your email template:

| Variable | Description | Form Field |
|----------|-------------|------------|
| `{{name}}` | Contact's name | Name input |
| `{{email}}` | Contact's email | Email input |
| `{{phone}}` | Contact's phone | Phone input |
| `{{eventType}}` | Type of event | Event Type dropdown |
| `{{eventDate}}` | Preferred event date | Event Date input |
| `{{guestCount}}` | Number of guests | Guest Count input |
| `{{message}}` | Additional message | Message textarea |
| `{{title}}` | Email subject title | Auto-generated from event type |
| `{{time}}` | Submission timestamp | Auto-generated |

## 🔧 Testing

1. Start your React app: `npm start`
2. Fill out the contact form
3. Submit the form
4. Check your email for the inquiry

## 💰 Pricing

- **Free Tier**: 200 emails/month
- **Paid Plans**: Starting at $15/month for 1,000 emails
- **Enterprise**: Custom pricing for high volume

## 🛡️ Security Notes

- Your public key is safe to expose in frontend code
- EmailJS handles email sending securely
- No backend required
- Spam protection included

## 🚨 Troubleshooting

### Common Issues:

1. **"Service not found" error**
   - Check your Service ID is correct
   - Ensure your email service is properly connected

2. **"Template not found" error**
   - Verify your Template ID is correct
   - Check template variables match the form data

3. **Emails not sending**
   - Check browser console for errors
   - Verify all credentials are updated
   - Ensure you're not exceeding free tier limits

### Support:
- EmailJS Documentation: [docs.emailjs.com](https://docs.emailjs.com/)
- EmailJS Support: [support@emailjs.com](mailto:support@emailjs.com)

## 🎉 Success!

Once configured, your contact form will:
- Send real emails to your inbox
- Include all form data in a professional format
- Provide instant feedback to users
- Handle errors gracefully
- Work without any backend setup 