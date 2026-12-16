import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type Work = {
  title: string
  slug: string
  industry: string
  overview: string
  liveUrl?: string | null
  coverImage: string
}

export function hasLivePreview(project: Work) {
  return Boolean(project.coverImage && project.liveUrl?.startsWith('https://') &&
    ['reflection-elite', 'traceclient'].includes(project.slug))
}

export default function LiveWorkCard({ project }: { project: Work }) {
  const url = project.liveUrl!
  const host = new URL(url).hostname
  return (
    <article className="live-work flex flex-col rounded-2xl border border-white/15 overflow-hidden bg-[#111419] text-white shadow-lg">
      <a href={url} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline-offset-[-4px]" aria-label={`Visit ${project.title} in a new tab`}>
        <div className="flex items-center gap-2 px-5 py-3 text-xs text-slate-200">
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#c8f542]" />
          {host}
          <ArrowUpRight aria-hidden size={18} className="ml-auto motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </div>
        <div className="overflow-hidden">
          <Image src={project.coverImage} alt={`${project.title} homepage`} width={1440} height={900}
            sizes="(min-width: 1280px) 620px, (min-width: 768px) 48vw, 100vw"
            className="w-full h-auto motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035]" />
        </div>
      </a>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs uppercase tracking-wider text-[#c8f542]">{project.industry}</p>
        <h3 className="text-2xl font-semibold mt-2">{project.title}</h3>
        <p className="mt-3 mb-6 text-slate-300 leading-relaxed">{project.overview}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#c8f542] text-black px-5 py-3 hover:bg-white transition-colors">
            Visit site <ArrowUpRight aria-hidden size={16}/>
          </a>
          <Link href={`/portfolio/${project.slug}`} prefetch={false} className="py-3 underline underline-offset-4">View project</Link>
        </div>
      </div>
    </article>
  )
}
