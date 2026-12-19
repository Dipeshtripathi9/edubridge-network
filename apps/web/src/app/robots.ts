import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/blog';

// Private areas are disallowed for every crawler. Search engines and AI answer
// engines (ChatGPT, Gemini, Claude, Perplexity…) are explicitly welcome on the
// rest — being citable by them is the point of the blog.
const PRIVATE = ['/admin', '/manage', '/messages', '/notifications', '/profile', '/saved', '/dashboard', '/onboarding', '/auth'];
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Google-Extended',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
