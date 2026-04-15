import { Request, Response } from 'express';
import { DOMAIN_EXTENSIONS } from '@/utils/seedData';

// POST /api/domain/check - Check domain availability
export const checkDomain = async (req: Request, res: Response) => {
  try {
    const { domain, tld } = req.body;

    if (!domain || !tld) {
      return res.status(400).json({
        success: false,
        error: 'Domain and TLD are required',
        message: 'Please provide both domain name and top-level domain',
      });
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple mock logic for domain availability
    const unavailableDomains = ['google', 'facebook', 'youtube', 'twitter', 'instagram'];
    const isAvailable = !unavailableDomains.includes(domain.toLowerCase());

    const extension = DOMAIN_EXTENSIONS.find(ext => ext.tld === tld);
    const price = extension?.price || 120000;

    const suggestedAlternatives = isAvailable ? [] : [
      `${domain}-online${tld}`,
      `${domain}-official${tld}`,
      `my-${domain}${tld}`,
      `${domain}web${tld}`,
    ];

    res.json({
      success: true,
      data: {
        domain: `${domain}${tld}`,
        available: isAvailable,
        price,
        currency: 'IDR',
        suggestedAlternatives,
      },
      message: isAvailable ? 'Domain is available' : 'Domain is not available',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to check domain availability',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// GET /api/domain/suggestions - Get domain suggestions
export const getDomainSuggestions = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Query parameter is required',
        message: 'Please provide a search query',
      });
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const suggestions = [
      { domain: `${q}.com`, available: true, price: 120000, currency: 'IDR' },
      { domain: `${q}.id`, available: true, price: 85000, currency: 'IDR' },
      { domain: `${q}-online.com`, available: true, price: 120000, currency: 'IDR' },
      { domain: `my-${q}.com`, available: true, price: 120000, currency: 'IDR', premium: true },
      { domain: `${q}.net`, available: true, price: 140000, currency: 'IDR' },
      { domain: `${q}.org`, available: true, price: 160000, currency: 'IDR' },
      { domain: `${q}.co.id`, available: true, price: 95000, currency: 'IDR' },
      { domain: `${q}.web.id`, available: true, price: 55000, currency: 'IDR' },
    ];

    res.json({
      success: true,
      data: suggestions,
      message: 'Domain suggestions retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get domain suggestions',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
