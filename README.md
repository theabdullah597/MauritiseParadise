# Mauritius Paradise Website

## EmailJS setup

1. Copy `.env.example` to `.env`.
2. Add your EmailJS values:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
3. Restart the dev server after updating `.env`.

### EmailJS template example

Use this in your EmailJS template body:

```txt
New website contact form message

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

Send response to: {{from_email}}
Business inbox: {{business_email}}
```

Suggested EmailJS fields:
- **To email**: `info@mauritiusparadisecatering.co.uk`
- **Subject**: `New enquiry from {{from_name}}`
