'use client'

import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { toRouteHref } from './seriesData'

/**
 * Endspace Theme - Previous/Next Article Navigation
 * Prioritizes sequential chapters when the post belongs to a slug-prefix series;
 * falls back to global chronological prev/next for standalone posts.
 */
export default function ArticleAdjacent({ prev, next, series }) {
  if (!siteConfig('ENDSPACE_ARTICLE_ADJACENT', true, CONFIG)) {
    return null
  }

  const inSeries = Boolean(series && series.items && series.items.length >= 2)
  const resolvedPrev = inSeries ? series.prev : prev
  const resolvedNext = inSeries ? series.next : next

  // If both are empty, don't show
  if (!resolvedPrev && !resolvedNext) {
    return null
  }

  const headerText = inSeries
    ? `SERIES_NAV // ${series.title} (${String(series.currentIndex + 1).padStart(2, '0')} / ${String(series.total).padStart(2, '0')})`
    : 'NAVIGATION // Related Articles'

  const prevLabel = inSeries ? 'PREV_CHAPTER' : 'PREV_POST'
  const nextLabel = inSeries ? 'NEXT_CHAPTER' : 'NEXT_POST'
  const prevEmpty = inSeries ? '// SERIES_START' : '// NO_PREV_ARTICLE'
  const nextEmpty = inSeries ? '// SERIES_END' : '// NO_NEXT_ARTICLE'

  return (
    <section className="my-8">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-4 bg-[var(--endspace-accent-yellow)]" />
        <span className="tech-text text-xs text-[var(--endspace-text-muted)]">
          {headerText}
        </span>
        <div className="flex-1 h-px bg-[var(--endspace-border-base)]" />
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Previous Article / Chapter */}
        {resolvedPrev ? (
          <SmartLink
            href={resolvedPrev.href || toRouteHref(resolvedPrev.slug)}
            className="group endspace-frame p-5 flex flex-col justify-between min-h-[100px] hover:border-[var(--endspace-accent-yellow)] transition-all duration-300"
          >
            {/* Direction Label */}
            <div className="flex items-center gap-2 mb-3">
              <i className="fas fa-chevron-left text-[var(--endspace-accent-cyan)] text-xs" />
              <span className="tech-text text-xs text-[var(--endspace-text-muted)]">
                {prevLabel}
              </span>
              {inSeries && resolvedPrev.seriesBadge && (
                <span className="es-series-adj-badge">{resolvedPrev.seriesBadge}</span>
              )}
            </div>

            {/* Title */}
            <div className="text-[var(--endspace-text-primary)] font-semibold line-clamp-2 transition-colors">
              {resolvedPrev.title}
            </div>

            {/* Scan Line Effect -> Strong Yellow Line */}
            <div className="mt-3 h-1 bg-[var(--endspace-accent-yellow)] opacity-0 group-hover:opacity-100 transition-opacity" />
          </SmartLink>
        ) : (
          <div className="endspace-frame p-5 flex items-center justify-center min-h-[100px] opacity-40">
            <span className="tech-text text-xs text-[var(--endspace-text-muted)]">
              {prevEmpty}
            </span>
          </div>
        )}

        {/* Next Article / Chapter */}
        {resolvedNext ? (
          <SmartLink
            href={resolvedNext.href || toRouteHref(resolvedNext.slug)}
            className="group endspace-frame p-5 flex flex-col justify-between min-h-[100px] hover:border-[var(--endspace-accent-yellow)] transition-all duration-300"
          >
            {/* Direction Label */}
            <div className="flex items-center justify-end gap-2 mb-3">
              {inSeries && resolvedNext.seriesBadge && (
                <span className="es-series-adj-badge">{resolvedNext.seriesBadge}</span>
              )}
              <span className="tech-text text-xs text-[var(--endspace-text-muted)]">
                {nextLabel}
              </span>
              <i className="fas fa-chevron-right text-[var(--endspace-accent-cyan)] text-xs" />
            </div>

            {/* Title */}
            <div className="text-[var(--endspace-text-primary)] font-semibold line-clamp-2 text-right transition-colors">
              {resolvedNext.title}
            </div>

            {/* Scan Line Effect -> Strong Yellow Line */}
            <div className="mt-3 h-1 bg-[var(--endspace-accent-yellow)] opacity-0 group-hover:opacity-100 transition-opacity" />
          </SmartLink>
        ) : (
          <div className="endspace-frame p-5 flex items-center justify-center min-h-[100px] opacity-40">
            <span className="tech-text text-xs text-[var(--endspace-text-muted)]">
              {nextEmpty}
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
