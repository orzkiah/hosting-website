import { Request, Response } from 'express';
import { FAQS } from '@/utils/seedData';

// GET /api/faqs - Get all FAQs
export const getFAQs = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    
    let filteredFAQs = [...FAQS];
    
    // Filter by category
    if (category && typeof category === 'string') {
      filteredFAQs = filteredFAQs.filter(faq => 
        faq.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    // Sort by order field
    filteredFAQs.sort((a, b) => a.order - b.order);
    
    res.json({
      success: true,
      data: filteredFAQs,
      message: 'FAQs retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve FAQs',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
