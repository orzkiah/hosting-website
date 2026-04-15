import { Request, Response } from 'express';
import { HOSTING_PACKAGES } from '@/utils/seedData';

// GET /api/hosting/packages - Get all hosting packages
export const getHostingPackages = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: HOSTING_PACKAGES,
      message: 'Hosting packages retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve hosting packages',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// GET /api/hosting/packages/:id - Get specific hosting package
export const getHostingPackageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const packageData = HOSTING_PACKAGES.find(pkg => pkg.id === id);

    if (!packageData) {
      return res.status(404).json({
        success: false,
        error: 'Package not found',
        message: `Hosting package with id '${id}' not found`,
      });
    }

    res.json({
      success: true,
      data: packageData,
      message: 'Hosting package retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve hosting package',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
