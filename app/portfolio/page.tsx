import PortfolioIndex from '@/components/PortfolioIndex'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function PortfolioPage() {
  const [projects, categories] = await Promise.all([
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true, title: true, slug: true, client: true, industry: true,
        overview: true, coverImage: true, liveUrl: true, results: true, techStack: true,
        category: { select: { name: true, slug: true } },
      },
    }).catch(() => []),
    prisma.category.findMany({
      select: { name: true, slug: true },
      orderBy: { name: 'asc' },
    }).catch(() => []),
  ])

  return <PortfolioIndex projects={projects} categories={categories} />
}
