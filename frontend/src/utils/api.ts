import { useState, useEffect } from 'react';
import { ApiResponse, DomainCheckRequest, DomainCheckResponse, DomainSuggestion } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(
          data.message || 'Request failed',
          response.status,
          data
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new ApiError('Network error. Please check your connection.');
      }

      throw new ApiError('An unexpected error occurred');
    }
  }

  // Hosting Packages
  async getHostingPackages() {
    return this.request('/hosting/packages');
  }

  async getHostingPackage(id: string) {
    return this.request(`/hosting/packages/${id}`);
  }

  // Domain Checker
  async checkDomain(request: DomainCheckRequest): Promise<ApiResponse<DomainCheckResponse>> {
    return this.request('/domain/check', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getDomainSuggestions(query: string): Promise<ApiResponse<DomainSuggestion[]>> {
    return this.request(`/domain/suggestions?q=${encodeURIComponent(query)}`);
  }

  // Blog
  async getBlogPosts(params?: {
    page?: number;
    limit?: number;
    category?: string;
    tag?: string;
  }) {
    const searchParams = new URLSearchParams();
    
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.category) searchParams.set('category', params.category);
    if (params?.tag) searchParams.set('tag', params.tag);

    const query = searchParams.toString();
    return this.request(`/blog/posts${query ? `?${query}` : ''}`);
  }

  async getBlogPost(slug: string) {
    return this.request(`/blog/posts/${slug}`);
  }

  async getBlogCategories() {
    return this.request('/blog/categories');
  }

  async getBlogTags() {
    return this.request('/blog/tags');
  }

  // Contact
  async submitContactForm(formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  // Newsletter
  async subscribeNewsletter(email: string) {
    return this.request('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  // Testimonials
  async getTestimonials() {
    return this.request('/testimonials');
  }

  // FAQ
  async getFAQs(category?: string) {
    const query = category ? `?category=${encodeURIComponent(category)}` : '';
    return this.request(`/faqs${query}`);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
export { ApiError };

// Utility functions for common API patterns
export const useApiHook = <T, P extends Record<string, any> = Record<string, any>>(
  apiCall: (params: P) => Promise<ApiResponse<T>>,
  options?: {
    immediate?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: Error) => void;
  }
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = async (params: P) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiCall(params);
      if (response.success) {
        setData(response.data);
        options?.onSuccess?.(response.data);
      } else {
        throw new Error(response.message || 'API request failed');
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      options?.onError?.(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (options?.immediate) {
      execute({} as P);
    }
  }, [execute, options?.immediate]);

  return { data, loading, error, execute, refetch: execute };
};

// Mock API for development (when backend is not available)
export const mockApiClient = {
  async checkDomain(request: DomainCheckRequest): Promise<ApiResponse<DomainCheckResponse>> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const domain = request.domain.toLowerCase();
    const availableDomains = ['example', 'test', 'demo', 'mywebsite', 'company'];
    const isAvailable = availableDomains.some(available => domain.includes(available));
    
    return {
      success: true,
      data: {
        domain: `${request.domain}${request.tld}`,
        available: isAvailable,
        price: request.tld === '.com' ? 120000 : 85000,
        currency: 'IDR',
        suggestedAlternatives: isAvailable ? [] : [
          `${domain}-online${request.tld}`,
          `${domain}-official${request.tld}`,
          `my-${domain}${request.tld}`,
        ],
      },
    };
  },

  async getDomainSuggestions(query: string): Promise<ApiResponse<DomainSuggestion[]>> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const suggestions = [
      { domain: `${query}.com`, available: true, price: 120000, currency: 'IDR' },
      { domain: `${query}.id`, available: true, price: 85000, currency: 'IDR' },
      { domain: `${query}-online.com`, available: true, price: 120000, currency: 'IDR' },
      { domain: `my-${query}.com`, available: true, price: 120000, currency: 'IDR', premium: true },
    ];
    
    return {
      success: true,
      data: suggestions,
    };
  },
};
