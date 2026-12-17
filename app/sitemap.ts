import { offerKeys } from '@/lib/offers'
import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'
import { fallbackCaseStudies } from '@/lib/fallback-case-studies'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fourfrontlab.tech').replace(/\/+$/, '')
  const staticRoutes = [
    '', '/pricing', '/consultation', ...offerKeys.map(key => '/' + key), '/about', '/services', '/services/website-development',
    '/services/shopify-catalog-check', '/services/business-automation', '/services/ai-solutions',
    '/services/digital-marketing', '/services/custom-software',
    '/portfolio', '/insights', '/contact', '/privacy', '/terms',
  ].map((route) => ({
    url: baseUrl + route,
    priority: route === '' ? 1 : route.startsWith('/services') ? 0.9 : 0.8,
  }))

  const [projects, posts] = await Promise.all([
    prisma.project.findMany({ select: { slug: true, published: true, updatedAt: true } }).catch(() => []),
    prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    }).catch(() => []),
  ])

  const storedSlugs = new Set(projects.map(({ slug }) => slug))
  const fallbackRoutes = Object.keys(fallbackCaseStudies)
    .filter((slug) => !storedSlugs.has(slug))
    .map((slug) => ({ url: baseUrl + '/portfolio/' + slug, priority: 0.7 }))

  return [
    ...staticRoutes,
    ...fallbackRoutes,
    ...projects.filter(({ published }) => published).map(({ slug, updatedAt }) => ({
      url: baseUrl + '/portfolio/' + slug,
      lastModified: updatedAt,
      priority: 0.7,
    })),
    ...posts.map(({ slug, updatedAt }) => ({
      url: baseUrl + '/insights/' + slug,
      lastModified: updatedAt,
      priority: 0.7,
    })),
  ]
}
