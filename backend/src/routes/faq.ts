import { Router } from 'express';
import { getFAQs } from '@/controllers/faqController';

const router = Router();

// GET /api/faqs - Get all FAQs
router.get('/', getFAQs);

export default router;
