import { Request, Response } from 'express';
import { BLOG_POSTS } from '@/utils/seedData';

// GET /api/blog/posts - Get all blog posts
export const getBlogPosts = async (req: Request, res: Response) => {
  try {
    const { page = '1', limit = '10', category, tag } = req.query;
    
    let filteredPosts = [...BLOG_POSTS];
    
    // Filter by category
    if (category && typeof category === 'string') {
      filteredPosts = filteredPosts.filter(post => 
        post.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    // Filter by tag
    if (tag && typeof tag === 'string') {
      filteredPosts = filteredPosts.filter(post => 
        post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
    }
    
    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
    
    res.json({
      success: true,
      data: {
        posts: paginatedPosts,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: filteredPosts.length,
          totalPages: Math.ceil(filteredPosts.length / limitNum),
        },
      },
      message: 'Blog posts retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve blog posts',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// GET /api/blog/posts/:slug - Get specific blog post
export const getBlogPost = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    
    const post = BLOG_POSTS.find(p => p.slug === slug);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Blog post not found',
        message: `Blog post with slug '${slug}' not found`,
      });
    }
    
    res.json({
      success: true,
      data: post,
      message: 'Blog post retrieved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve blog post',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
