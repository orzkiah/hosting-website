import { Request, Response } from 'express';

// POST /api/contact - Submit contact form
export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'All fields are required',
        message: 'Please provide name, email, subject, and message',
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format',
        message: 'Please provide a valid email address',
      });
    }

    // Simulate saving contact form
    console.log('Contact form submission:', { name, email, subject, message });

    res.json({
      success: true,
      data: {
        id: Date.now().toString(),
        name,
        email,
        subject,
        message,
        status: 'NEW',
        createdAt: new Date().toISOString(),
      },
      message: 'Contact form submitted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to submit contact form',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// POST /api/newsletter/subscribe - Subscribe to newsletter
export const subscribeNewsletter = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'Email is required',
        message: 'Please provide an email address',
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format',
        message: 'Please provide a valid email address',
      });
    }

    // Simulate newsletter subscription
    console.log('Newsletter subscription:', { email });

    res.json({
      success: true,
      data: {
        id: Date.now().toString(),
        email,
        active: true,
        createdAt: new Date().toISOString(),
      },
      message: 'Successfully subscribed to newsletter',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to subscribe to newsletter',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
