/**
 * Contact Form API Route
 * Handles contact form submissions with validation
 * Requirements: 5.2, 5.3, 5.4, 5.6
 */

export default async function handler(req, res) {
  // Validate HTTP method (POST only)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Extract form data
  const { name, email, message } = req.body;

  // Validate required fields exist
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Validate non-empty fields (trim whitespace)
  if (name.trim().length === 0 || email.trim().length === 0 || message.trim().length === 0) {
    return res.status(400).json({ error: 'Fields cannot be empty or contain only whitespace' });
  }

  // Validate email format using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Process the form submission
  // In a real application, this would send an email or save to a database
  console.log('Contact form submission:', { name: name.trim(), email: email.trim(), message: message.trim() });

  // Return success response
  return res.status(200).json({ success: true, message: 'Message sent successfully' });
}
