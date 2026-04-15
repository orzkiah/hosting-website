import { Router } from 'express';
import { checkDomain, getDomainSuggestions } from '@/controllers/domainController';

const router = Router();

// POST /api/domain/check - Check domain availability
router.post('/check', checkDomain);

// GET /api/domain/suggestions - Get domain suggestions
router.get('/suggestions', getDomainSuggestions);

export default router;
