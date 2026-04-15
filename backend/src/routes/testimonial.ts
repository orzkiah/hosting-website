import { Router } from 'express';
import { getTestimonials } from '@/controllers/testimonialController';

const router = Router();

// GET /api/testimonials - Get all testimonials
router.get('/', getTestimonials);

export default router;
