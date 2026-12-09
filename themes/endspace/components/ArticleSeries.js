'use client'

import SmartLink from '@/components/SmartLink'
import { useEffect, useRef, useState } from 'react'

/**
 * Endspace Theme - Collapsible Article Series Panel
 * Industrial HUD frame matching .es-code-frame and .es-compare-frame.
 */
export default function ArticleSeries({ series }) {
  const [expanded, setExpanded] = useState(false)
  const bodyRef = useRef(null)
  const activeItemRef = useRef(null)

  const seriesKey = series?.key || ''
  const currentIdx = series?.currentIndex ?? -1

  // Reset to collapsed when navigating to another chapter or series
  useEffect(() => {
    setExpanded(false)
  }, [seriesKey, currentIdx])

  // Center the active chapter inside the drawer when expanded (without moving page scroll)
  useEffect(() => {
    if (!expanded) return
    const container = bodyRef.current
    const activeEl = activeItemRef.current
    if (!container || !activeEl) return

    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.offsetHeight / 2
    container.scrollTop = Math.max(0, targetTop)
  }, [expanded, seriesKey, currentIdx])

  if (!series || !Array.isArray(series.items) || series.items.length < 2) {
    return null
  }

  const currentPos = series.currentIndex + 1
  const progressPct = Math.round((currentPos / series.total) * 100)
  const padTotal = String(series.total).padStart(2, '0')
  const padCurrent = String(currentPos).padStart(2, '0')

  return (
    <section
      className={`es-series-frame${expanded ? ' is-expanded' : ''}`}
      aria-label={`系列目录：${series.title}`}
    >
      <div className="es-series-header">
        <button
          type="button"
          className="es-series-trigger"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="es-series-badge">SERIES</span>
          <span className="es-series-title" title={series.title}>
            {series.title}
          </span>
          <span className="es-series-meta">
            {'// '}
            {padCurrent} / {padTotal}
          </span>
        </button>

        <div className="es-series-actions">
          <button
            type="button"
            className="es-series-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'FOLD' : 'INDEX'}
          </button>
        </div>

        <div className="es-series-progress" aria-hidden="true">
          <div
            className="es-series-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {expanded && (
        <nav
          ref={bodyRef}
          className="es-series-body"
          aria-label={`${series.title} 章节列表`}
        >
          <ol className="es-series-list">
            {series.items.map((item, idx) => {
              const isCurrent = idx === series.currentIndex
              return (
                <li
                  key={item.id || item.slug}
                  ref={isCurrent ? activeItemRef : null}
                  className={`es-series-item${isCurrent ? ' is-current' : ''}`}
                >
                  {isCurrent ? (
                    <div className="es-series-row" aria-current="page">
                      <span className="es-series-num">{item.seriesBadge}</span>
                      <span className="es-series-item-title">{item.title}</span>
                      <span className="es-series-state">READING</span>
                    </div>
                  ) : (
                    <SmartLink href={item.href} className="es-series-row es-series-link">
                      <span className="es-series-num">{item.seriesBadge}</span>
                      <span className="es-series-item-title">{item.title}</span>
                      {item.isIndex && (
                        <span className="es-series-chip">OVERVIEW</span>
                      )}
                    </SmartLink>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
      )}
    </section>
  )
}
