/**
 * Endspace Theme - Slug-prefix Article Series Resolver
 *
 * Groups sequential articles that share the same slug prefix + trailing chapter number:
 * - Compact form:   article/cpp00, article/cpp01 .. article/cpp13, article/srp01, article/pbr02, article/cloud01
 * - Separator form: article/ue5-01, article/volumetric-cloud-02, article/sky_03
 *
 * Standalone slugs (introduce, shadow, batching), UUIDs, and single-item matches (e.g. games202)
 * return null so normal articles remain unaffected.
 */

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const HEX32_RE = /^[0-9a-f]{32}$/i
const SEPARATOR_SLUG_RE = /^([a-z][a-z0-9_-]*?)[-_](\d{1,3})$/i
const COMPACT_SLUG_RE = /^([a-z]+)(\d{1,3})$/i

export function normalizeSlugPath(slug) {
  if (typeof slug !== 'string') return ''
  return slug.trim().replace(/^\/+|\/+$/g, '')
}

export function toRouteHref(slug) {
  const normalized = normalizeSlugPath(slug)
  return normalized ? `/${normalized}` : '/'
}

export function parseSeriesSlug(slug) {
  const normalized = normalizeSlugPath(slug)
  if (!normalized) return null

  const segments = normalized.split('/')
  const leaf = segments[segments.length - 1]
  if (!leaf || UUID_RE.test(leaf) || HEX32_RE.test(leaf)) {
    return null
  }

  let match = leaf.match(SEPARATOR_SLUG_RE)
  if (!match) {
    match = leaf.match(COMPACT_SLUG_RE)
  }
  if (!match) return null

  const prefix = match[1]
  const rawNum = match[2]
  const order = parseInt(rawNum, 10)
  if (Number.isNaN(order)) return null

  return {
    key: prefix.toLowerCase(),
    prefix,
    order,
    rawNum,
    padLen: Math.max(2, rawNum.length)
  }
}

export function extractTitleStem(title) {
  if (typeof title !== 'string') return ''
  return title
    .trim()
    .replace(/\s*[:：].*$/, '')
    .replace(
      /\s*[（(【[]?\s*(?:第\s*)?(?:[一二三四五六七八九十百零]+|\d+)\s*[课章篇讲节回部卷]?\s*[）)】\]]?\s*$/,
      ''
    )
    .trim()
}

export function deriveSeriesTitle(prefixKey, sortedItems, customTitles = {}) {
  if (customTitles && typeof customTitles === 'object') {
    const direct = customTitles[prefixKey]
    if (typeof direct === 'string' && direct.trim()) {
      return direct.trim()
    }
    const lowerHit = Object.entries(customTitles).find(
      ([k, v]) =>
        k.toLowerCase() === prefixKey && typeof v === 'string' && v.trim()
    )
    if (lowerHit) return lowerHit[1].trim()
  }

  // Prefer the 00 overview/index post title when present (e.g. cpp00 -> "C++ Base")
  const indexPost = sortedItems.find(
    (item) => item.seriesOrder === 0 && item.title && item.title.trim()
  )
  if (indexPost) {
    return indexPost.title.trim()
  }

  // Otherwise find a shared stem across at least 2 posts (e.g. "PBR学习总结" / "Unity体积云渲染")
  const stemCounts = new Map()
  for (const item of sortedItems) {
    const stem = extractTitleStem(item.title)
    if (stem.length < 2) continue
    const norm = stem.replace(/\s+/g, '').toLowerCase()
    const entry = stemCounts.get(norm)
    if (entry) {
      entry.count += 1
    } else {
      stemCounts.set(norm, { display: stem, count: 1 })
    }
  }

  let bestStem = null
  for (const entry of stemCounts.values()) {
    if (entry.count >= 2 && (!bestStem || entry.count > bestStem.count)) {
      bestStem = entry
    }
  }
  if (bestStem) {
    return bestStem.display
  }

  return prefixKey.replace(/[-_]+/g, ' ').toUpperCase()
}

export function resolveArticleSeries(post, allNavPages, customTitles = {}) {
  if (!post || !post.slug) return null

  const currentParsed = parseSeriesSlug(post.slug)
  if (!currentParsed) return null

  const currentSlugNorm = normalizeSlugPath(post.slug).toLowerCase()
  const byKey = new Map()

  const addCandidate = (candidate) => {
    if (!candidate || !candidate.slug) return
    if (candidate.type && candidate.type !== 'Post') return

    const parsed = parseSeriesSlug(candidate.slug)
    if (!parsed || parsed.key !== currentParsed.key) return

    const slugNorm = normalizeSlugPath(candidate.slug).toLowerCase()
    if (!byKey.has(slugNorm)) {
      byKey.set(slugNorm, {
        id: candidate.id || slugNorm,
        title: candidate.title || slugNorm,
        slug: candidate.slug,
        href: toRouteHref(candidate.slug),
        publishDay: candidate.publishDay || '',
        seriesOrder: parsed.order,
        rawNum: parsed.rawNum,
        isIndex: parsed.order === 0
      })
    }
  }

  if (Array.isArray(allNavPages)) {
    for (const page of allNavPages) {
      addCandidate(page)
    }
  }
  addCandidate(post)

  if (byKey.size < 2) return null

  const sorted = Array.from(byKey.values()).sort((a, b) => {
    if (a.seriesOrder !== b.seriesOrder) return a.seriesOrder - b.seriesOrder
    return a.slug.localeCompare(b.slug)
  })

  const maxDigits = sorted.reduce(
    (acc, item) => Math.max(acc, String(item.seriesOrder).length),
    2
  )

  const items = sorted.map((item) => ({
    ...item,
    seriesBadge: String(item.seriesOrder).padStart(maxDigits, '0')
  }))

  const currentIndex = items.findIndex((item) => {
    if (post.id && item.id && item.id === post.id) return true
    return normalizeSlugPath(item.slug).toLowerCase() === currentSlugNorm
  })

  if (currentIndex === -1) return null

  return {
    key: currentParsed.key,
    title: deriveSeriesTitle(currentParsed.key, items, customTitles),
    items,
    currentIndex,
    total: items.length,
    prev: currentIndex > 0 ? items[currentIndex - 1] : null,
    next: currentIndex < items.length - 1 ? items[currentIndex + 1] : null
  }
}
