import { fireEvent, render, screen } from '@testing-library/react'
import ImageCompare, {
  parseCompareCaption,
  prepareImageCompareRecordMap
} from '@/components/ImageCompare'

const makeTwoColumnRecordMap = ({
  leftCaption = '[compare] 优化前',
  rightCaption = '优化后',
  leftExtraBlocks = [],
  rightExtraBlocks = [],
  signedUrls = {}
} = {}) => ({
  signed_urls: signedUrls,
  block: {
    'col-list': {
      value: {
        id: 'col-list',
        type: 'column_list',
        content: ['col-left', 'col-right']
      }
    },
    'col-left': {
      value: {
        id: 'col-left',
        type: 'column',
        content: ['img-left', ...leftExtraBlocks.map(b => b.id)]
      }
    },
    'col-right': {
      value: {
        id: 'col-right',
        type: 'column',
        content: ['img-right', ...rightExtraBlocks.map(b => b.id)]
      }
    },
    'img-left': {
      value: {
        id: 'img-left',
        type: 'image',
        format: { block_width: 340 },
        properties: {
          source: [['https://example.com/before.png']],
          ...(leftCaption ? { caption: [[leftCaption]] } : {})
        }
      }
    },
    'img-right': {
      value: {
        id: 'img-right',
        type: 'image',
        format: { block_width: 340 },
        properties: {
          source: [['https://example.com/after.png']],
          ...(rightCaption ? { caption: [[rightCaption]] } : {})
        }
      }
    },
    ...Object.fromEntries(
      [...leftExtraBlocks, ...rightExtraBlocks].map(b => [b.id, { value: b }])
    )
  }
})

describe('parseCompareCaption', () => {
  it('parses bracketed English and Chinese compare tags with optional percentage', () => {
    expect(parseCompareCaption('[compare]')).toEqual({
      isCompare: true,
      label: '',
      initialPosition: null
    })
    expect(parseCompareCaption('[compare 30%] 关闭多散射')).toEqual({
      isCompare: true,
      label: '关闭多散射',
      initialPosition: 30
    })
    expect(parseCompareCaption('【对比 70%】 优化前')).toEqual({
      isCompare: true,
      label: '优化前',
      initialPosition: 70
    })
  })

  it('parses colon prefix and bare keyword forms', () => {
    expect(parseCompareCaption('compare: Raw Pass')).toEqual({
      isCompare: true,
      label: 'Raw Pass',
      initialPosition: null
    })
    expect(parseCompareCaption('对比：开启体积光')).toEqual({
      isCompare: true,
      label: '开启体积光',
      initialPosition: null
    })
    expect(parseCompareCaption('对比 40%')).toEqual({
      isCompare: true,
      label: '',
      initialPosition: 40
    })
  })

  it('does not trigger on ordinary captions', () => {
    expect(parseCompareCaption('普通图片说明')).toEqual({
      isCompare: false,
      label: '普通图片说明',
      initialPosition: null
    })
  })
})

describe('prepareImageCompareRecordMap', () => {
  it('converts marked two-column images into a compare block without mutating input', () => {
    const mapImageUrl = jest.fn((src, block) => `${src}?w=${block.format.block_width}`)
    const original = makeTwoColumnRecordMap({
      leftCaption: '[compare 35%] 优化前',
      rightCaption: '优化后'
    })

    const prepared = prepareImageCompareRecordMap(original, mapImageUrl)

    expect(prepared).not.toBe(original)
    expect(original.block['col-list'].value.type).toBe('column_list')
    expect(prepared.block['col-list'].value.type).toBe('code')
    expect(prepared.block['col-list'].value.format.__imageCompare).toEqual({
      beforeSrc: 'https://example.com/before.png?w=0',
      afterSrc: 'https://example.com/after.png?w=0',
      beforeLabel: '优化前',
      afterLabel: '优化后',
      initialPosition: 35
    })
  })

  it('supports pipe shorthand on left image and ignores trailing empty text blocks', () => {
    const original = makeTwoColumnRecordMap({
      leftCaption: '[compare] 关闭阴影 | 开启阴影',
      rightCaption: '',
      leftExtraBlocks: [{ id: 'empty-1', type: 'text', properties: { title: [['   ']] } }]
    })

    const prepared = prepareImageCompareRecordMap(original)
    expect(prepared.block['col-list'].value.format.__imageCompare).toMatchObject({
      beforeLabel: '关闭阴影',
      afterLabel: '开启阴影',
      initialPosition: 50
    })
  })

  it('prefers recordMap.signed_urls when available', () => {
    const original = makeTwoColumnRecordMap({
      signedUrls: {
        'img-left': 'https://signed.example.com/before-signed.png'
      }
    })

    const prepared = prepareImageCompareRecordMap(original)
    expect(prepared.block['col-list'].value.format.__imageCompare.beforeSrc).toBe(
      'https://signed.example.com/before-signed.png'
    )
  })

  it('leaves unmarked two-column images and text+image columns untouched', () => {
    const plain = makeTwoColumnRecordMap({
      leftCaption: '左侧截图',
      rightCaption: '右侧截图'
    })
    expect(prepareImageCompareRecordMap(plain)).toBe(plain)

    const withText = makeTwoColumnRecordMap({
      leftCaption: '[compare] 前',
      leftExtraBlocks: [
        { id: 'note-1', type: 'text', properties: { title: [['附加说明文字']] } }
      ]
    })
    expect(prepareImageCompareRecordMap(withText)).toBe(withText)
  })
})

describe('ImageCompare component', () => {
  it('supports click jump, drag, reset, and keyboard adjustments', () => {
    const { container } = render(
      <ImageCompare
        beforeSrc='/before.png'
        afterSrc='/after.png'
        beforeLabel='关闭多散射'
        afterLabel='开启多散射'
        initialPosition={50}
      />
    )

    const slider = screen.getByRole('slider')
    const resetBtn = screen.getByRole('button', { name: 'RESET' })
    const stage = container.querySelector('.es-compare-stage')

    expect(slider).toHaveAttribute('aria-valuenow', '50')
    expect(resetBtn).toBeDisabled()

    stage.getBoundingClientRect = () => ({
      left: 100,
      top: 0,
      width: 400,
      height: 200,
      right: 500,
      bottom: 200
    })

    const dispatchPointer = (type, clientX) => {
      const evt = new MouseEvent(type, { bubbles: true, cancelable: true, clientX, button: 0 })
      Object.defineProperty(evt, 'pointerType', { value: 'mouse' })
      Object.defineProperty(evt, 'pointerId', { value: 1 })
      fireEvent(stage, evt)
    }

    // Click at 75% (100 + 300)
    dispatchPointer('pointerdown', 400)
    expect(slider).toHaveAttribute('aria-valuenow', '75')
    expect(resetBtn).not.toBeDisabled()

    // Drag to 25% (100 + 100)
    dispatchPointer('pointermove', 200)
    expect(slider).toHaveAttribute('aria-valuenow', '25')
    dispatchPointer('pointerup', 200)

    // Keyboard adjustments
    fireEvent.keyDown(slider, { key: 'ArrowRight', shiftKey: true })
    expect(slider).toHaveAttribute('aria-valuenow', '35')
    fireEvent.keyDown(slider, { key: 'Home' })
    expect(slider).toHaveAttribute('aria-valuenow', '0')
    fireEvent.keyDown(slider, { key: 'End' })
    expect(slider).toHaveAttribute('aria-valuenow', '100')

    // Reset back to 50%
    fireEvent.click(resetBtn)
    expect(slider).toHaveAttribute('aria-valuenow', '50')
    expect(resetBtn).toBeDisabled()
  })
})
