import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react'
import { normalizeWork, type RawWorkInput } from '@/lib/work-presentation'

export function hasLivePreview(project: RawWorkInput) {
  return normalizeWork(project).isLiveSite
}

export default function LiveWorkCard({ project }: { project: RawWorkInput }) {
  const work = normalizeWork(project)

  const mediaHeader = (
    <>
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs border-b border-[var(--dm-border)] bg-[var(--dm-bg)]/70">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden
            className={`h-2 w-2 rounded-full shrink-0 ${
              work.isLiveSite ? 'bg-[#365e84] dark:bg-[#a9c8eb]' : 'bg-[var(--dm-text-muted)]/60'
            }`}
          />
          <span className="font-mono text-[11px] truncate text-[var(--dm-text-muted)]">
            {work.isLiveSite ? work.liveHost : work.industry}
          </span>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
            work.isLiveSite
              ? 'bg-[#a9c8eb] text-[#141910]'
              : 'bg-[var(--dm-card-bg)] text-[var(--dm-text-muted)] border border-[var(--dm-border)]'
          }`}
        >
          {work.isLiveSite ? 'Live site' : 'Sample concept'}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--dm-card-bg)] border-b border-[var(--dm-border)]">
        <Image
          src={work.coverImage}
          alt={`${work.title} preview`}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 48vw, 100vw"
          className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
    </>
  )

  return (
    <article className="live-work group flex flex-col rounded-2xl border border-[var(--dm-border)] hover:border-[var(--dm-accent)] overflow-hidden bg-[var(--dm-surface)] text-[var(--dm-text)] shadow-sm hover:shadow-xl transition-all duration-300">
      {work.isLiveSite && work.liveUrl ? (
        <a
          href={work.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block focus-visible:outline-offset-[-4px]"
          aria-label={`Visit ${work.title} live website`}
        >
          {mediaHeader}
        </a>
      ) : (
        <Link
          href={`/portfolio/${work.slug}`}
          prefetch={false}
          className="block focus-visible:outline-offset-[-4px]"
        >
          {mediaHeader}
        </Link>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--dm-accent)]">
          {work.industry}
        </p>
        <h3 className="text-xl sm:text-2xl font-semibold mt-1.5 tracking-tight">
          {work.title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[var(--dm-text-muted)] leading-relaxed">
          {work.overview}
        </p>

        <ul className="mt-4 mb-6 space-y-2 border-t border-[var(--dm-border)] pt-4 text-xs sm:text-[13px] text-[var(--dm-text)]/90">
          {work.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 leading-snug">
              <Check aria-hidden className="w-4 h-4 text-[var(--dm-accent)] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1 text-sm font-semibold">
          {work.isLiveSite && work.liveUrl ? (
            <>
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#a9c8eb] text-[#141910] px-5 py-2.5 hover:opacity-90 transition-opacity"
              >
                Visit live site <ArrowUpRight aria-hidden size={16} />
              </a>
              <Link
                href={`/portfolio/${work.slug}`}
                prefetch={false}
                className="inline-flex min-h-[44px] items-center px-2 py-2.5 underline underline-offset-4 hover:text-[var(--dm-accent)] transition-colors"
              >
                Project details
              </Link>
            </>
          ) : (
            <Link
              href={`/portfolio/${work.slug}`}
              prefetch={false}
              className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[var(--dm-border)] bg-[var(--dm-bg)] px-4 py-2.5 hover:border-[var(--dm-accent)] transition-colors"
            >
              <span>See project details</span>
              <ArrowRight aria-hidden size={16} />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
