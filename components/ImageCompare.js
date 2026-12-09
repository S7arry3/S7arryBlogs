import { useCallback, useEffect, useRef, useState } from 'react'

const COMPARE_BRACKET_RE =
  /^\s*[\[【]\s*(?:compare|对比)(?:\s*[:：]?\s*(\d{1,3})\s*%?)?\s*[\]】]\s*[:：]?\s*(.*)$/i
const COMPARE_COLON_RE =
  /^\s*(?:compare|对比)(?:\s+(\d{1,3})\s*%?)?\s*[:：]\s*(.*)$/i
const COMPARE_BARE_RE = /^\s*(?:compare|对比)(?:\s+(\d{1,3})\s*%?)?\s*$/i

const clampPosition = value => {
  const num = Number(value)
  if (!Number.isFinite(num)) return 50
  return Math.max(0, Math.min(100, num))
}

const extractPlainText = richText => {
  if (!Array.isArray(richText)) return ''
  return richText
    .map(segment => (Array.isArray(segment) ? segment[0] : ''))
    .join('')
    .trim()
}

const unwrapBlockValue = entry => {
  if (!entry || typeof entry !== 'object') return null
  let value = entry.value || entry
  if (value && value.value && typeof value.value === 'object' && value.value.type) {
    value = value.value
  }
  return value && typeof value === 'object' ? value : null
}

/**
 * 解析 Notion 图片 Caption 中的对比标记。
 * 支持格式：
 * - [compare] / 【compare】 / [对比] / 【对比】
 * - [compare 30%] 优化前 / [对比 70%] 优化前
 * - compare: 优化前 / 对比：优化前
 * - [compare] 优化前 | 优化后（仅写在一侧即可同时命名左右标签）
 */
export const parseCompareCaption = rawCaption => {
  const text = (rawCaption || '').trim()
  if (!text) {
    return { isCompare: false, label: '', initialPosition: null }
  }

  let match = text.match(COMPARE_BRACKET_RE)
  if (match) {
    return {
      isCompare: true,
      initialPosition: match[1] != null ? clampPosition(match[1]) : null,
      label: (match[2] || '').trim()
    }
  }

  match = text.match(COMPARE_COLON_RE)
  if (match) {
    return {
      isCompare: true,
      initialPosition: match[1] != null ? clampPosition(match[1]) : null,
      label: (match[2] || '').trim()
    }
  }

  match = text.match(COMPARE_BARE_RE)
  if (match) {
    return {
      isCompare: true,
      initialPosition: match[1] != null ? clampPosition(match[1]) : null,
      label: ''
    }
  }

  return { isCompare: false, label: text, initialPosition: null }
}

const extractSingleColumnImage = (columnBlock, blocks) => {
  const children = columnBlock?.content
  if (!Array.isArray(children) || children.length === 0) return null

  const images = []
  for (const childId of children) {
    const child = unwrapBlockValue(blocks[childId])
    if (!child) continue
    if (child.type === 'text') {
      // 忽略 Notion 栏内误留的空段落
      if (!extractPlainText(child.properties?.title)) {
        continue
      }
      return null
    }
    if (child.type === 'image') {
      images.push(child)
    } else {
      return null
    }
  }

  return images.length === 1 ? images[0] : null
}

const resolveImageSrc = (imgBlock, recordMap, mapImageUrl) => {
  if (!imgBlock) return ''
  let source =
    recordMap?.signed_urls?.[imgBlock.id] ||
    imgBlock?.properties?.source?.[0]?.[0] ||
    imgBlock?.format?.display_source ||
    ''
  if (!source) return ''
  if (/^data:/i.test(source)) return source

  if (imgBlock.space_id && /^https?:\/\//i.test(source)) {
    try {
      const url = new URL(source)
      if (!url.searchParams.has('spaceId')) {
        url.searchParams.set('spaceId', imgBlock.space_id)
      }
      source = url.toString()
    } catch (err) {
      /* ignore invalid URL */
    }
  }

  if (typeof mapImageUrl === 'function') {
    // 清除两栏窄宽限制，让对比图以全宽高清规格加载
    const fullWidthBlock = {
      ...imgBlock,
      format: {
        ...(imgBlock.format || {}),
        block_width: 0
      }
    }
    return mapImageUrl(source, fullWidthBlock) || source
  }

  return source
}

const replaceBlockValue = (entry, nextValue) => {
  if (entry?.value?.value && typeof entry.value.value === 'object') {
    return {
      ...entry,
      value: {
        ...entry.value,
        value: nextValue
      }
    }
  }
  if (entry?.value && typeof entry.value === 'object') {
    return {
      ...entry,
      value: nextValue
    }
  }
  return { value: nextValue }
}

/**
 * 浅拷贝预处理 Notion recordMap：
 * 将带有对比标记的两栏双图（column_list）转换为合成块，供 NotionPage 无缝渲染为 <ImageCompare />。
 * 普通两栏双图与非双图分栏均保持原样不修改。
 */
export const prepareImageCompareRecordMap = (recordMap, mapImageUrl) => {
  const blocks = recordMap?.block
  if (!blocks || typeof blocks !== 'object') {
    return recordMap
  }

  let nextBlocks = null

  for (const [blockId, entry] of Object.entries(blocks)) {
    const block = unwrapBlockValue(entry)
    if (!block || block.type !== 'column_list') continue
    if (!Array.isArray(block.content) || block.content.length !== 2) continue

    const leftCol = unwrapBlockValue(blocks[block.content[0]])
    const rightCol = unwrapBlockValue(blocks[block.content[1]])
    if (!leftCol || !rightCol) continue
    if (leftCol.type !== 'column' || rightCol.type !== 'column') continue

    const beforeBlock = extractSingleColumnImage(leftCol, blocks)
    const afterBlock = extractSingleColumnImage(rightCol, blocks)
    if (!beforeBlock || !afterBlock) continue

    const leftCaption = extractPlainText(beforeBlock.properties?.caption)
    const rightCaption = extractPlainText(afterBlock.properties?.caption)
    const leftParsed = parseCompareCaption(leftCaption)
    const rightParsed = parseCompareCaption(rightCaption)

    if (!leftParsed.isCompare && !rightParsed.isCompare) {
      continue
    }

    const beforeSrc = resolveImageSrc(beforeBlock, recordMap, mapImageUrl)
    const afterSrc = resolveImageSrc(afterBlock, recordMap, mapImageUrl)
    if (!beforeSrc || !afterSrc) continue

    let beforeLabel = leftParsed.label
    let afterLabel = rightParsed.label

    // 支持只在左图写 `[compare] 左标签 | 右标签` 的快捷语法
    if (beforeLabel && !afterLabel && /[|｜]/.test(beforeLabel)) {
      const parts = beforeLabel.split(/[|｜]/).map(s => s.trim())
      if (parts.length >= 2) {
        beforeLabel = parts[0]
        afterLabel = parts[1]
      }
    } else if (!beforeLabel && afterLabel && /[|｜]/.test(afterLabel)) {
      const parts = afterLabel.split(/[|｜]/).map(s => s.trim())
      if (parts.length >= 2) {
        beforeLabel = parts[0]
        afterLabel = parts[1]
      }
    }

    const initialPosition = clampPosition(
      leftParsed.initialPosition ?? rightParsed.initialPosition ?? 50
    )

    if (!nextBlocks) {
      nextBlocks = { ...blocks }
    }

    const syntheticValue = {
      ...block,
      type: 'code',
      content: [],
      format: {
        ...(block.format || {}),
        __imageCompare: {
          beforeSrc,
          afterSrc,
          beforeLabel: beforeLabel || 'BEFORE',
          afterLabel: afterLabel || 'AFTER',
          initialPosition
        }
      }
    }

    nextBlocks[blockId] = replaceBlockValue(entry, syntheticValue)
  }

  if (!nextBlocks) {
    return recordMap
  }

  return {
    ...recordMap,
    block: nextBlocks
  }
}

/**
 * Endspace 工业风前后图片对比组件（UE 官方文档风格：拖拽 + 点击跳转 + 触屏 + 键盘微调）
 */
const ImageCompare = ({
  beforeSrc,
  afterSrc,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  initialPosition = 50
}) => {
  const safeInitial = clampPosition(initialPosition)
  const [position, setPosition] = useState(safeInitial)
  const [isDragging, setIsDragging] = useState(false)
  const stageRef = useRef(null)

  useEffect(() => {
    setPosition(safeInitial)
  }, [safeInitial, beforeSrc, afterSrc])

  const updateFromClientX = useCallback(clientX => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = ((clientX - rect.left) / rect.width) * 100
    setPosition(clampPosition(ratio))
  }, [])

  const handlePointerDown = useCallback(
    event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      event.preventDefault()
      try {
        stageRef.current?.setPointerCapture?.(event.pointerId)
      } catch (err) {
        /* ignore unsupported pointer capture */
      }
      setIsDragging(true)
      updateFromClientX(event.clientX)
    },
    [updateFromClientX]
  )

  const handlePointerMove = useCallback(
    event => {
      if (!isDragging) return
      updateFromClientX(event.clientX)
    },
    [isDragging, updateFromClientX]
  )

  const handlePointerEnd = useCallback(event => {
    setIsDragging(false)
    try {
      if (stageRef.current?.hasPointerCapture?.(event.pointerId)) {
        stageRef.current.releasePointerCapture(event.pointerId)
      }
    } catch (err) {
      /* ignore */
    }
  }, [])

  const handleKeyDown = useCallback(event => {
    const step = event.shiftKey ? 10 : 2
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setPosition(prev => clampPosition(prev - step))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setPosition(prev => clampPosition(prev + step))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setPosition(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPosition(100)
    }
  }, [])

  const roundedPos = Math.round(position)
  const isAtInitial = Math.abs(position - safeInitial) < 0.5

  return (
    <figure
      className={`es-compare-frame${isDragging ? ' is-dragging' : ''}`}
      data-testid='es-image-compare'>
      {/* 工业顶栏：斜切 COMPARE 铭牌 + 左右对照标题 + 实时比例 + 复位 */}
      <div className='es-compare-header'>
        <div className='es-compare-header-left'>
          <span className='es-compare-badge'>COMPARE</span>
          <span className='es-compare-meta' title={`${beforeLabel} / ${afterLabel}`}>
            {beforeLabel} <span className='es-compare-sep'>/</span> {afterLabel}
          </span>
        </div>
        <div className='es-compare-actions'>
          <span className='es-compare-readout' aria-live='off'>
            {roundedPos}%
          </span>
          <button
            type='button'
            className='es-compare-btn'
            disabled={isAtInitial}
            onClick={() => setPosition(safeInitial)}
            title={`重置到 ${Math.round(safeInitial)}%`}>
            RESET
          </button>
        </div>
      </div>

      {/* 主对比视口 */}
      <div
        ref={stageRef}
        className='es-compare-stage'
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}>
        {/* 底层：右图（After）撑开真实宽高比 */}
        <img
          src={afterSrc}
          alt={afterLabel}
          className='es-compare-img es-compare-img-after'
          draggable={false}
          loading='lazy'
        />

        {/* 顶层：左图（Before）通过 clip-path 无变形裁切 */}
        <div
          className='es-compare-overlay'
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src={beforeSrc}
            alt={beforeLabel}
            className='es-compare-img es-compare-img-before'
            draggable={false}
            loading='lazy'
          />
        </div>

        {/* 画面角标标签（靠近边界时自动淡出避免遮挡） */}
        <span
          className={`es-compare-tag es-compare-tag-left${position < 16 ? ' is-hidden' : ''}`}>
          {beforeLabel}
        </span>
        <span
          className={`es-compare-tag es-compare-tag-right${position > 84 ? ' is-hidden' : ''}`}>
          {afterLabel}
        </span>

        {/* 竖向分割线与 UE 风格工业手柄 */}
        <div
          className='es-compare-divider'
          style={{ left: `${position}%` }}
          role='slider'
          tabIndex={0}
          aria-label={`对比滑块：${beforeLabel} 与 ${afterLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedPos}
          onKeyDown={handleKeyDown}>
          <div className='es-compare-line' />
          <div className='es-compare-handle'>
            <svg
              width='18'
              height='18'
              viewBox='0 0 18 18'
              fill='none'
              aria-hidden='true'>
              <path d='M6.5 4.5L2 9L6.5 13.5V4.5Z' fill='currentColor' />
              <path d='M11.5 4.5L16 9L11.5 13.5V4.5Z' fill='currentColor' />
            </svg>
          </div>
        </div>
      </div>
    </figure>
  )
}

export default ImageCompare
