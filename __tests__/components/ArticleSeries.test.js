import { fireEvent, render, screen } from '@testing-library/react'
import {
  deriveSeriesTitle,
  parseSeriesSlug,
  resolveArticleSeries
} from '@/themes/endspace/components/seriesData'
import ArticleSeries from '@/themes/endspace/components/ArticleSeries'
import ArticleAdjacent from '@/themes/endspace/components/ArticleAdjacent'

jest.mock('@/components/SmartLink', () => {
  return function MockSmartLink({ href, children, ...rest }) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    )
  }
})

jest.mock('@/lib/config', () => ({
  siteConfig: (_key, defaultVal) => defaultVal
}))

const sampleNavPages = [
  { id: 'intro', slug: 'article/introduce', title: '这里是S7ARRY_SPACE' },
  { id: 'games202', slug: 'article/games202', title: '<GAMES202>高质量实时渲染' },
  {
    id: 'games101',
    slug: 'article/373fd514-60c1-8091-882a-d6af5d266cb4',
    title: '<GAMES101>现代计算机图形学入门'
  },
  { id: 'cpp08', slug: 'article/cpp08', title: '结构体 struct' },
  { id: 'cpp00', slug: 'article/cpp00', title: 'C++ Base' },
  { id: 'cpp07', slug: 'article/cpp07', title: '存储区域' },
  { id: 'cpp09', slug: 'article/cpp09', title: '从源文件到可执行文件' },
  { id: 'pbr02', slug: 'article/pbr02', title: 'PBR 学习总结：实战篇' },
  { id: 'pbr01', slug: 'article/pbr01', title: 'PBR学习总结：理论篇' },
  { id: 'ue5-02', slug: 'article/ue5-02', title: 'UE5渲染管线（二）：RDG' },
  { id: 'ue5-01', slug: 'article/ue5-01', title: 'UE5渲染管线（一）：RHI' }
]

describe('parseSeriesSlug', () => {
  it('parses compact alpha+number slugs and separator slugs', () => {
    expect(parseSeriesSlug('article/cpp00')).toMatchObject({
      key: 'cpp',
      order: 0,
      padLen: 2
    })
    expect(parseSeriesSlug('/article/cpp13/')).toMatchObject({
      key: 'cpp',
      order: 13,
      padLen: 2
    })
    expect(parseSeriesSlug('article/ue5-01')).toMatchObject({
      key: 'ue5',
      order: 1,
      padLen: 2
    })
    expect(parseSeriesSlug('article/volumetric-cloud_03')).toMatchObject({
      key: 'volumetric-cloud',
      order: 3,
      padLen: 2
    })
  })

  it('ignores standalone slugs and UUIDs', () => {
    expect(parseSeriesSlug('article/introduce')).toBeNull()
    expect(parseSeriesSlug('article/cloud')).toBeNull()
    expect(
      parseSeriesSlug('article/373fd514-60c1-8091-882a-d6af5d266cb4')
    ).toBeNull()
    expect(parseSeriesSlug('')).toBeNull()
  })
})

describe('resolveArticleSeries', () => {
  it('groups and sorts out-of-order chapters ascending and prefers 00 title', () => {
    const series = resolveArticleSeries(
      { id: 'cpp08', slug: 'article/cpp08', title: '结构体 struct' },
      sampleNavPages
    )
    expect(series).not.toBeNull()
    expect(series.key).toBe('cpp')
    expect(series.title).toBe('C++ Base')
    expect(series.items.map(i => i.seriesBadge)).toEqual([
      '00',
      '07',
      '08',
      '09'
    ])
    expect(series.currentIndex).toBe(2)
    expect(series.prev.slug).toBe('article/cpp07')
    expect(series.next.slug).toBe('article/cpp09')
  })

  it('derives shared title stem when no 00 index post exists and supports custom titles', () => {
    const pbrSeries = resolveArticleSeries(
      { id: 'pbr01', slug: 'article/pbr01', title: 'PBR学习总结：理论篇' },
      sampleNavPages
    )
    expect(pbrSeries.title).toBe('PBR学习总结')
    expect(pbrSeries.prev).toBeNull()
    expect(pbrSeries.next.slug).toBe('article/pbr02')

    const ue5Series = resolveArticleSeries(
      { id: 'ue5-02', slug: 'article/ue5-02', title: 'UE5渲染管线（二）：RDG' },
      sampleNavPages
    )
    expect(ue5Series.title).toBe('UE5渲染管线')
    expect(ue5Series.prev.slug).toBe('article/ue5-01')
    expect(ue5Series.next).toBeNull()

    expect(
      deriveSeriesTitle('pbr', pbrSeries.items, { pbr: 'PBR 物理渲染专题' })
    ).toBe('PBR 物理渲染专题')
  })

  it('returns null for single-post numeric slugs like games202 and non-series posts', () => {
    expect(
      resolveArticleSeries(
        { id: 'games202', slug: 'article/games202', title: '<GAMES202>高质量实时渲染' },
        sampleNavPages
      )
    ).toBeNull()
    expect(
      resolveArticleSeries(
        { id: 'intro', slug: 'article/introduce', title: '这里是S7ARRY_SPACE' },
        sampleNavPages
      )
    ).toBeNull()
  })
})

describe('ArticleSeries and ArticleAdjacent UI', () => {
  it('renders collapsed by default and toggles chapter list on click', () => {
    const series = resolveArticleSeries(
      { id: 'cpp08', slug: 'article/cpp08', title: '结构体 struct' },
      sampleNavPages
    )

    render(<ArticleSeries series={series} />)

    expect(screen.getByText('C++ Base')).toBeInTheDocument()
    expect(screen.queryByText('READING')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'INDEX' }))

    expect(screen.getByText('READING')).toBeInTheDocument()
    expect(screen.getByText('OVERVIEW')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /存储区域/ })).toHaveAttribute(
      'href',
      '/article/cpp07'
    )

    fireEvent.click(screen.getByRole('button', { name: 'FOLD' }))
    expect(screen.queryByText('READING')).not.toBeInTheDocument()
  })

  it('switches ArticleAdjacent between series chapter nav and global post nav', () => {
    const series = resolveArticleSeries(
      { id: 'cpp00', slug: 'article/cpp00', title: 'C++ Base' },
      sampleNavPages
    )

    const { rerender } = render(
      <ArticleAdjacent
        prev={{ slug: 'article/cloud', title: 'Unity体积云' }}
        next={{ slug: 'article/shadow', title: 'Shadow总结' }}
        series={series}
      />
    )

    expect(screen.getByText('// SERIES_START')).toBeInTheDocument()
    expect(screen.getByText('NEXT_CHAPTER')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /存储区域/ })).toHaveAttribute(
      'href',
      '/article/cpp07'
    )

    rerender(
      <ArticleAdjacent
        prev={{ slug: 'article/cloud', title: 'Unity体积云' }}
        next={{ slug: 'article/shadow', title: 'Shadow总结' }}
        series={null}
      />
    )

    expect(screen.getByText('PREV_POST')).toBeInTheDocument()
    expect(screen.getByText('NEXT_POST')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Unity体积云/ })).toHaveAttribute(
      'href',
      '/article/cloud'
    )
  })
})
