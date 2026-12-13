import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/api/', '/admin/', '/documents/success'];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowed,
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'Bingbot',
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-Web',
          'anthropic-ai',
          'PerplexityBot',
          'Perplexity-User',
          'Applebot',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'CCBot',
        ],
        allow: '/',
        disallow: disallowed,
      },
    ],
    sitemap: 'https://www.fop-help.com/sitemap.xml',
    host: 'https://www.fop-help.com',
  }
}
