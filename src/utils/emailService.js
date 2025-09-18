// Email service using SendGrid API
class EmailService {
  constructor() {
    this.apiKey = process.env.REACT_APP_SENDGRID_API_KEY;
    this.fromEmail = process.env.REACT_APP_FROM_EMAIL || 'noreply@smarteventplanner.com';
  }

  async sendEmail({ to, subject, content, senderName = 'Smart Event Planner' }) {
    if (!this.apiKey) {
      throw new Error('SendGrid API key not configured');
    }

    try {
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personalizations: [
            {
              to: [{ email: to }],
              subject: subject,
            },
          ],
          from: {
            email: this.fromEmail,
            name: senderName,
          },
          content: [
            {
              type: 'text/plain',
              value: content,
            },
          ],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`SendGrid API error: ${errorData.errors?.[0]?.message || 'Unknown error'}`);
      }

      return { success: true, message: 'Email sent successfully' };
    } catch (error) {
      console.error('Email sending failed:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }

  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  sanitizeContent(content) {
    // Basic content sanitization
    return content
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .trim();
  }
}

export default new EmailService();