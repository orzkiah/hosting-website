import { Router } from 'express';
import { getHostingPackages, getHostingPackageById } from '@/controllers/hostingController';

const router = Router();

// GET /api/hosting/packages - Get all hosting packages
router.get('/packages', getHostingPackages);

// GET /api/hosting/packages/:id - Get specific hosting package
router.get('/packages/:id', getHostingPackageById);

export default router;
