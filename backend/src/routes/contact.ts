import { Router } from 'express';
import { submitContactForm, subscribeNewsletter } from '@/controllers/contactController';

const router = Router();

// POST /api/contact - Submit contact form
router.post('/', submitContactForm);

// POST /api/newsletter/subscribe - Subscribe to newsletter
router.post('/newsletter/subscribe', subscribeNewsletter);

export default router;
