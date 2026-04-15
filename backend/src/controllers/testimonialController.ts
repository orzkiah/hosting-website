import { Request, Response } from 'express';
import { TESTIMONIALS } from '@/utils/seedData';

// GET /api/testimonials - Get all testimonials
export const getTestimonials = async (req: Request, res: Response) => {
  try {
    const { limit, featured } = req.query;
    
    let filteredTestimonials = [...TESTIMONIALS];
    
    // Filter by featured status
    if (featured === 'true') {
      filteredTestimonials = filteredTestimonials.filter(t => t.rating === 5);
    }
    
    // Apply limit
    if (limit && typeof limit === 'string') {
      const limitNum = parseInt(limit);
      filteredTestimonials = filteredTestimonials.slice(0, limitNum);
    }
    
    res.json({
      success: true,
      data: filteredTestimonials,
      message: 'Testimonials retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve testimonials',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
