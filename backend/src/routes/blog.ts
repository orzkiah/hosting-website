import { Router } from 'express';
import { getBlogPosts, getBlogPost } from '@/controllers/blogController';

const router = Router();

// GET /api/blog/posts - Get all blog posts
router.get('/posts', getBlogPosts);

// GET /api/blog/posts/:slug - Get specific blog post
router.get('/posts/:slug', getBlogPost);

export default router;
