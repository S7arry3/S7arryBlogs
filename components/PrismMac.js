import { useEffect, useRef } from 'react'
import Prism from 'prismjs'
// 静态预载高频语言，彻底消除 C/C++/GLSL/Shader/脚本等依赖外部 CDN 导致的无高亮与闪烁
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-c'
import 'prismjs/components/prism-cpp'
import 'prismjs/components/prism-glsl'
import 'prismjs/components/prism-hlsl'
import 'prismjs/components/prism-csharp'
import 'prismjs/components/prism-python'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-cmake'
import 'prismjs/components/prism-yaml'
import 'prismjs/components/prism-markdown'
import 'prismjs/components/prism-sql'

import 'prismjs/plugins/toolbar/prism-toolbar'
import 'prismjs/plugins/toolbar/prism-toolbar.min.css'
import 'prismjs/plugins/show-language/prism-show-language'
import 'prismjs/plugins/copy-to-clipboard/prism-copy-to-clipboard'
import 'prismjs/plugins/line-numbers/prism-line-numbers'
import 'prismjs/plugins/line-numbers/prism-line-numbers.css'

// mermaid图
import { loadExternalResource } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { useGlobal } from '@/lib/global'
import { siteConfig } from '@/lib/config'

// Notion 常见把 Unity HLSL/CG 片段标记为 GLSL，补充向量/矩阵类型高亮
// 注意：不能在 Prism.languages.glsl 上挂载自定义属性，因为 Prism.matchGrammar 会 for..in 遍历所有自有属性
const EXTENDED_GRAMMARS = new WeakSet()
if (Prism?.languages?.glsl && !EXTENDED_GRAMMARS.has(Prism.languages.glsl)) {
  const baseKeyword = Prism.languages.glsl.keyword
  const hlslScalarVector =
    /\b(?:bool|double|dword|float|half|int|min(?:10float|12int|16(?:float|int|uint))|uint)(?:[1-4](?:x[1-4])?)?\b/
  Prism.languages.glsl.keyword = Array.isArray(baseKeyword)
    ? [...baseKeyword, hlslScalarVector]
    : [baseKeyword, hlslScalarVector].filter(Boolean)
  EXTENDED_GRAMMARS.add(Prism.languages.glsl)
}

const NEW_LINE_EXP = /\n(?!$)/g

// Notion 没有 HLSL 选项，自动识别标为 GLSL / C++ / Plain 的 Unity Shader / HLSL 代码
const HLSL_CANDIDATE_LANGS = new Set([
  '',
  'glsl',
  'cpp',
  'c++',
  'c',
  'plain',
  'plaintext',
  'text',
  'none'
])
const HLSL_HINT_RE =
  /\b(?:(?:float|half|double|int|uint|bool|dword)[2-4](?:x[2-4])?|cbuffer|tbuffer|StructuredBuffer|RWStructuredBuffer|ByteAddressBuffer|Texture(?:1D|2D|3D|Cube)(?:Array)?|SamplerState|SamplerComparisonState|SV_Position|SV_Target\d?|HLSLPROGRAM|ENDHLSL|CGPROGRAM|ENDCG|TEXTURE2D|TEXTURE3D|SAMPLER|CBUFFER_START|UNITY_[A-Z0-9_]+)\b/
const GLSL_ONLY_RE =
  /\b(?:[ibdu]?vec[2-4]|d?mat[2-4](?:x[2-4])?|sampler(?:1D|2D|3D|Cube)|gl_Position|gl_FragColor|gl_FragCoord|layout\s*\()\b/
const CPP_ONLY_RE =
  /#\s*include\s*<|\b(?:std::|namespace\b|template\s*<|nullptr\b|constexpr\b|cout\b|cin\b|endl\b)/
const CAPTION_LANG_OVERRIDE_RE =
  /^\s*(?:lang\s*:\s*)?(hlsl|glsl|shaderlab|wgsl|cpp|c\+\+|csharp|c#|python|bash|cmake|json|yaml)\s*$/i

const LANGUAGE_LABELS = {
  none: 'TEXT',
  plain: 'TEXT',
  plaintext: 'TEXT',
  text: 'TEXT',
  txt: 'TEXT',
  c: 'C',
  cpp: 'C++',
  'c++': 'C++',
  csharp: 'C#',
  cs: 'C#',
  glsl: 'GLSL',
  hlsl: 'HLSL',
  shader: 'SHADER',
  js: 'JAVASCRIPT',
  javascript: 'JAVASCRIPT',
  ts: 'TYPESCRIPT',
  typescript: 'TYPESCRIPT',
  jsx: 'JSX',
  tsx: 'TSX',
  py: 'PYTHON',
  python: 'PYTHON',
  sh: 'SHELL',
  bash: 'BASH',
  shell: 'SHELL',
  powershell: 'POWERSHELL',
  ps1: 'POWERSHELL',
  cmake: 'CMAKE',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  toml: 'TOML',
  md: 'MARKDOWN',
  markdown: 'MARKDOWN',
  html: 'HTML',
  markup: 'HTML',
  xml: 'XML',
  css: 'CSS',
  scss: 'SCSS',
  sql: 'SQL',
  dockerfile: 'DOCKER',
  docker: 'DOCKER',
  go: 'GO',
  rust: 'RUST',
  java: 'JAVA',
  lua: 'LUA'
}

/**
 * 代码美化相关
 * @author https://github.com/txs/
 * @returns
 */
const PrismMac = () => {
  const hostRef = useRef(null)
  const pathname = usePathname()
  const { isDarkMode } = useGlobal()
  const codeMacBar = siteConfig('CODE_MAC_BAR')
  const prismjsAutoLoader = siteConfig('PRISM_JS_AUTO_LOADER')
  const prismjsPath = siteConfig('PRISM_JS_PATH')

  const prismThemeSwitch = siteConfig('PRISM_THEME_SWITCH')
  const prismThemeDarkPath = siteConfig('PRISM_THEME_DARK_PATH')
  const prismThemeLightPath = siteConfig('PRISM_THEME_LIGHT_PATH')
  const prismThemePrefixPath = siteConfig('PRISM_THEME_PREFIX_PATH')

  const mermaidCDN = siteConfig('MERMAID_CDN')
  const codeLineNumbers = siteConfig('CODE_LINE_NUMBERS')

  const codeCollapse = siteConfig('CODE_COLLAPSE')
  const codeCollapseExpandDefault = siteConfig('CODE_COLLAPSE_EXPAND_DEFAULT')
  const codeCollapseMinLines = Number(siteConfig('CODE_COLLAPSE_MIN_LINES', 2))

  useEffect(() => {
    let isDisposed = false
    let stopLineNumbers = () => {}
    let domObserver = null
    let pendingTimer = null
    const retryTimers = []

    const resolveArticle = () =>
      hostRef.current?.closest('#notion-article') || getNotionArticle()

    const resolveIsEndspace = () =>
      Boolean(hostRef.current?.closest('#theme-endspace')) || isEndspaceTheme()

    const ensureAutoloaderConfig = () => {
      if (typeof window !== 'undefined' && !window.Prism) {
        window.Prism = Prism
      }
      if (window?.Prism?.plugins?.autoloader) {
        window.Prism.plugins.autoloader.languages_path = prismjsPath
      }
    }

    const syncThemeStyles = isEndspace => {
      if (isEndspace) {
        // Endspace 主题使用内置工业终端样式，卸载可能残留的外链 Prism 主题，避免样式冲突与闪烁
        removeExternalStyles([
          '/css/prism-mac-style.css',
          prismThemeDarkPath,
          prismThemeLightPath,
          prismThemePrefixPath
        ])
      } else {
        if (codeMacBar) {
          loadExternalResource('/css/prism-mac-style.css', 'css')
        }
        loadPrismThemeCSS(
          isDarkMode,
          prismThemeSwitch,
          prismThemeDarkPath,
          prismThemeLightPath,
          prismThemePrefixPath
        )
      }
    }

    const runEnhance = () => {
      if (isDisposed) return
      const currentArticle = resolveArticle()
      if (!currentArticle) return

      const isEndspace = resolveIsEndspace()
      syncThemeStyles(isEndspace)

      const hasCodeBlocks = Boolean(
        currentArticle.querySelector('pre.notion-code')
      )
      if (!hasCodeBlocks) return

      try {
        ensureAutoloaderConfig()

        if (isEndspace) {
          renderEndspaceCodeBlocks(currentArticle, {
            codeLineNumbers,
            codeCollapse,
            codeCollapseExpandDefault,
            codeCollapseMinLines
          })
          renderMermaid(mermaidCDN)
        } else {
          const dispose = renderPrismMac(codeLineNumbers)
          stopLineNumbers()
          stopLineNumbers = typeof dispose === 'function' ? dispose : () => {}
          renderMermaid(mermaidCDN)
          renderCollapseCode(codeCollapse, codeCollapseExpandDefault)
        }
      } catch (err) {
        console.warn('[PrismMac] render failed:', err)
      }
    }

    const scheduleEnhance = () => {
      if (isDisposed || pendingTimer) return
      pendingTimer = setTimeout(() => {
        pendingTimer = null
        runEnhance()
      }, 40)
    }

    // 立即增强一次（已静态打包 C/C++/GLSL/HLSL 等高频语言，无需等待外部 CDN）
    runEnhance()

    // 监听动态加载的 react-notion-x Code 组件挂载，彻底消除异步竞态
    const observeTarget = resolveArticle() || document.body
    if (observeTarget) {
      domObserver = new MutationObserver(() => {
        if (isDisposed) return
        const currentArticle = resolveArticle()
        if (!currentArticle) return
        const isEndspace = resolveIsEndspace()
        const hasUnenhanced = isEndspace
          ? Boolean(
              currentArticle.querySelector(
                'pre.notion-code:not([data-endspace-enhanced="1"])'
              )
            )
          : Array.from(currentArticle.querySelectorAll('pre.notion-code')).some(
              el => !el.closest('.code-toolbar')
            )
        if (!hasUnenhanced) return
        scheduleEnhance()
      })
      domObserver.observe(observeTarget, { childList: true, subtree: true })
    }

    // 首次水合 / dynamic chunk 延迟到达的有限次兜底检查，确保纯刷新首屏直出
    ;[60, 200, 500, 1200].forEach(ms => {
      const id = setTimeout(() => {
        if (isDisposed) return
        const currentArticle = resolveArticle()
        if (!currentArticle) return
        const hasPending = Boolean(
          currentArticle.querySelector(
            'pre.notion-code:not([data-endspace-enhanced="1"])'
          )
        )
        if (hasPending) {
          runEnhance()
        }
      }, ms)
      retryTimers.push(id)
    })

    // 后台异步加载 autoloader 作为冷门语言的兜底
    if (prismjsAutoLoader) {
      loadExternalResource(prismjsAutoLoader, 'js')
        .then(() => {
          if (isDisposed) return
          ensureAutoloaderConfig()
          const currentArticle = resolveArticle()
          if (!currentArticle) return
          // 仅对本地未内置的冷门语言触发一次补高亮
          const codes = currentArticle.querySelectorAll(
            'pre.notion-code:not(.language-mermaid) > code'
          )
          codes.forEach(codeEl => {
            const lang = extractLanguage(codeEl)
            if (lang && lang !== 'none' && !Prism.languages[lang]) {
              try {
                Prism.highlightElement(codeEl)
              } catch (e) {
                /* ignore */
              }
            }
          })
          runEnhance()
        })
        .catch(err => {
          console.warn('[PrismMac] prism autoloader load failed:', err)
        })
    }

    return () => {
      isDisposed = true
      if (pendingTimer) clearTimeout(pendingTimer)
      retryTimers.forEach(id => clearTimeout(id))
      if (domObserver) domObserver.disconnect()
      try {
        stopLineNumbers()
      } catch (e) {
        /* ignore */
      }
    }
  }, [pathname, isDarkMode])

  return <span ref={hostRef} style={{ display: 'none' }} aria-hidden='true' />
}

const isEndspaceTheme = () => {
  if (typeof document === 'undefined') return false
  return Boolean(document.getElementById('theme-endspace'))
}

const removeExternalStyles = hrefs => {
  if (typeof document === 'undefined') return
  hrefs.filter(Boolean).forEach(href => {
    const nodes = document.querySelectorAll(`link[href="${href}"]`)
    nodes.forEach(node => {
      if (node.parentNode) {
        node.parentNode.removeChild(node)
      }
    })
  })
}

const extractLanguage = el => {
  if (!el) return ''
  const cls = el.getAttribute('class') || ''
  const match = cls.match(/language-([\w+-]+)/i)
  return match ? match[1].toLowerCase() : ''
}

const normalizeLanguageId = lang => {
  const lower = (lang || '').toLowerCase().trim()
  if (lower === 'c++') return 'cpp'
  if (lower === 'c#') return 'csharp'
  if (lower === 'shaderlab') return 'hlsl'
  return lower
}

const replaceLanguageClass = (el, nextLang) => {
  if (!el || !nextLang) return
  const classes = Array.from(el.classList).filter(
    cls => !/^language-/i.test(cls)
  )
  classes.push(`language-${nextLang}`)
  el.className = classes.join(' ')
}

const resolveEffectiveLanguage = (pre, codeEl, rawCode) => {
  const originalLang = extractLanguage(codeEl) || extractLanguage(pre)

  // 1. 支持在 Notion 代码块 Caption 中填写 `hlsl` / `lang:hlsl` 等显式覆写语言
  const anchorEl = pre.closest('.es-code-frame') || pre.closest('.code-toolbar') || pre
  const nextSibling = anchorEl?.nextElementSibling
  if (nextSibling?.classList?.contains('notion-asset-caption')) {
    const captionText = (nextSibling.textContent || '').trim()
    const match = captionText.match(CAPTION_LANG_OVERRIDE_RE)
    if (match) {
      const overrideRaw = match[1].toLowerCase()
      const normalized = normalizeLanguageId(overrideRaw)
      nextSibling.style.display = 'none'
      return {
        prismLang: normalized,
        displayLang: overrideRaw === 'shaderlab' ? 'SHADERLAB' : formatLanguageLabel(normalized)
      }
    }
  }

  // 2. 自动识别 Unity Shader / HLSL（Notion 无 HLSL 选项时常借用 GLSL / C++）
  if (
    HLSL_CANDIDATE_LANGS.has(originalLang) &&
    HLSL_HINT_RE.test(rawCode) &&
    !GLSL_ONLY_RE.test(rawCode) &&
    !CPP_ONLY_RE.test(rawCode)
  ) {
    return {
      prismLang: 'hlsl',
      displayLang: 'HLSL'
    }
  }

  return {
    prismLang: originalLang,
    displayLang: formatLanguageLabel(originalLang)
  }
}

const formatLanguageLabel = lang => {
  if (!lang) return 'CODE'
  const lower = lang.toLowerCase()
  return LANGUAGE_LABELS[lower] || lower.toUpperCase()
}

const countCodeLines = text => {
  if (!text) return 0
  const match = text.match(NEW_LINE_EXP)
  return match ? match.length + 1 : 1
}

const getCleanCodeText = codeEl => {
  if (!codeEl) return ''
  const clone = codeEl.cloneNode(true)
  clone
    .querySelectorAll('.line-numbers-rows, .line-numbers-sizer')
    .forEach(node => node.remove())
  return clone.textContent || ''
}

const copyTextToClipboard = async text => {
  if (navigator?.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (err) {
      // fall through to textarea fallback
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch (err) {
    ok = false
  } finally {
    document.body.removeChild(textarea)
  }
  return ok
}

/**
 * Endspace 主题专属：Endfield 黄标机箱（一体化单层顶栏 + 行号 + 折叠 + 复制）
 */
const renderEndspaceCodeBlocks = (
  container,
  {
    codeLineNumbers,
    codeCollapse,
    codeCollapseExpandDefault,
    codeCollapseMinLines
  }
) => {
  const preList = Array.from(container.querySelectorAll('pre.notion-code'))
  if (preList.length === 0) return

  preList.forEach(pre => {
    const isMermaid =
      pre.classList.contains('language-mermaid') ||
      (pre.getAttribute('class') || '').includes('language-mermaid')
    if (isMermaid) {
      pre.dataset.endspaceEnhanced = '1'
      return
    }

    const codeEl = pre.querySelector('code')
    if (!codeEl) return

    const alreadyEnhanced = pre.dataset.endspaceEnhanced === '1'
    if (alreadyEnhanced && pre.closest('.es-code-frame')) {
      return
    }

    const rawCode = getCleanCodeText(codeEl)
    const { prismLang, displayLang } = resolveEffectiveLanguage(
      pre,
      codeEl,
      rawCode
    )
    if (prismLang && prismLang !== extractLanguage(codeEl)) {
      replaceLanguageClass(pre, prismLang)
      replaceLanguageClass(codeEl, prismLang)
    }

    // 保留横向滚动与精确 1:1 行号对齐，不强设 pre-wrap
    if (codeLineNumbers) {
      pre.classList.add('line-numbers')
      pre.style.whiteSpace = ''
    } else {
      pre.classList.remove('line-numbers')
    }

    // 补全语法高亮（同时触发 Prism toolbar 与 line-numbers 插件）
    try {
      Prism.highlightElement(codeEl)
    } catch (err) {
      console.warn('[PrismMac] highlightElement failed:', err)
    }

    // 如果 Prism toolbar 尚未包裹 pre，主动创建 .code-toolbar 包装层（保持 pre 直接位于 .code-toolbar 内，防止 autoloader 重复包裹）
    let toolbarWrapper = pre.parentNode?.classList?.contains('code-toolbar')
      ? pre.parentNode
      : null
    if (!toolbarWrapper && pre.parentNode) {
      toolbarWrapper = document.createElement('div')
      toolbarWrapper.className = 'code-toolbar'
      pre.parentNode.insertBefore(toolbarWrapper, pre)
      toolbarWrapper.appendChild(pre)
    }
    if (!toolbarWrapper || !toolbarWrapper.parentNode) return

    const lineCount = countCodeLines(rawCode)
    const langLabel = displayLang
    const collapsible = Boolean(codeCollapse && lineCount >= codeCollapseMinLines)

    let frame = toolbarWrapper.closest('.es-code-frame')
    let body = frame?.querySelector(':scope > .es-code-body')
    if (!frame) {
      frame = document.createElement('div')
      frame.className = 'es-code-frame'

      body = document.createElement('div')
      body.className = 'es-code-body'

      toolbarWrapper.parentNode.insertBefore(frame, toolbarWrapper)
      frame.appendChild(body)
      body.appendChild(toolbarWrapper)
    }

    let header = frame.querySelector(':scope > .es-code-header')
    if (!header) {
      header = document.createElement('div')
      header.className = 'es-code-header'

      const left = document.createElement('div')
      left.className = 'es-code-header-left'

      const badge = document.createElement('span')
      badge.className = 'es-code-badge'
      badge.textContent = langLabel

      const meta = document.createElement('span')
      meta.className = 'es-code-meta'
      meta.textContent = `// ${lineCount} ${lineCount === 1 ? 'LINE' : 'LINES'}`

      left.appendChild(badge)
      left.appendChild(meta)

      const actions = document.createElement('div')
      actions.className = 'es-code-actions'

      if (collapsible) {
        const foldBtn = document.createElement('button')
        foldBtn.type = 'button'
        foldBtn.className = 'es-code-btn es-code-fold-btn'

        const applyExpanded = (expanded, animate) => {
          frame.classList.toggle('is-collapsed', !expanded)
          foldBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false')
          foldBtn.textContent = expanded ? 'FOLD' : 'EXPAND'

          if (!animate) {
            body.style.maxHeight = expanded ? 'none' : '0px'
            return
          }

          if (expanded) {
            body.style.maxHeight = `${body.scrollHeight}px`
            const onEnd = event => {
              if (event.propertyName !== 'max-height') return
              body.removeEventListener('transitionend', onEnd)
              if (!frame.classList.contains('is-collapsed')) {
                body.style.maxHeight = 'none'
              }
            }
            body.addEventListener('transitionend', onEnd)
          } else {
            body.style.maxHeight = `${body.scrollHeight}px`
            // 强制回流使收起过渡生效
            void body.offsetHeight
            body.style.maxHeight = '0px'
          }
        }

        foldBtn.addEventListener('click', () => {
          const isCurrentlyCollapsed = frame.classList.contains('is-collapsed')
          applyExpanded(isCurrentlyCollapsed, true)
        })

        applyExpanded(Boolean(codeCollapseExpandDefault), false)
        actions.appendChild(foldBtn)
      }

      const copyBtn = document.createElement('button')
      copyBtn.type = 'button'
      copyBtn.className = 'es-code-btn es-code-copy-btn'
      copyBtn.textContent = 'COPY'

      let copyResetTimer = null
      const handleCopy = async () => {
        const textToCopy = getCleanCodeText(codeEl)
        const ok = await copyTextToClipboard(textToCopy)
        copyBtn.textContent = ok ? 'COPIED ✓' : 'FAILED'
        copyBtn.classList.toggle('is-copied', ok)
        if (copyResetTimer) clearTimeout(copyResetTimer)
        copyResetTimer = setTimeout(() => {
          copyBtn.textContent = 'COPY'
          copyBtn.classList.remove('is-copied')
        }, 1600)
      }
      copyBtn.addEventListener('click', () => {
        void handleCopy()
      })

      actions.appendChild(copyBtn)
      header.appendChild(left)
      header.appendChild(actions)
      frame.insertBefore(header, body)
    } else {
      const badge = header.querySelector('.es-code-badge')
      const meta = header.querySelector('.es-code-meta')
      if (badge) badge.textContent = langLabel
      if (meta) {
        meta.textContent = `// ${lineCount} ${lineCount === 1 ? 'LINE' : 'LINES'}`
      }
    }

    pre.dataset.endspaceEnhanced = '1'
  })
}

const getNotionArticle = () => {
  const inArticleWrapper = document.querySelector('#article-wrapper #notion-article')
  if (inArticleWrapper) return inArticleWrapper

  const candidates = Array.from(document.querySelectorAll('#notion-article'))
  if (candidates.length <= 1) return candidates[0] || null

  // 多主题并存时可能有多个 notion-article，优先选择正文内容更完整的节点
  const score = el => {
    const codeCount = el.querySelectorAll('pre.notion-code, .code-toolbar').length
    const blockCount = el.querySelectorAll('.notion, .notion-page, .notion-text').length
    return codeCount * 10 + blockCount
  }

  return candidates.sort((a, b) => score(b) - score(a))[0] || null
}

const getNotionArticles = () => {
  const inArticleWrapper = Array.from(
    document.querySelectorAll('#article-wrapper #notion-article')
  )
  if (inArticleWrapper.length > 0) return inArticleWrapper

  return Array.from(document.querySelectorAll('#notion-article'))
}

/**
 * 加载Prism主题样式
 */
const loadPrismThemeCSS = (
  isDarkMode,
  prismThemeSwitch,
  prismThemeDarkPath,
  prismThemeLightPath,
  prismThemePrefixPath
) => {
  let PRISM_THEME
  let PRISM_PREVIOUS
  if (prismThemeSwitch) {
    if (isDarkMode) {
      PRISM_THEME = prismThemeDarkPath
      PRISM_PREVIOUS = prismThemeLightPath
    } else {
      PRISM_THEME = prismThemeLightPath
      PRISM_PREVIOUS = prismThemeDarkPath
    }
    const previousTheme = document.querySelector(
      `link[href="${PRISM_PREVIOUS}"]`
    )
    if (
      previousTheme &&
      previousTheme.parentNode &&
      previousTheme.parentNode.contains(previousTheme)
    ) {
      previousTheme.parentNode.removeChild(previousTheme)
    }
    loadExternalResource(PRISM_THEME, 'css')
  } else {
    loadExternalResource(prismThemePrefixPath, 'css')
  }
}

/*
 * 将代码块转为可折叠对象
 */
const renderCollapseCode = (codeCollapse, codeCollapseExpandDefault) => {
  if (!codeCollapse) {
    return
  }

  const COLLAPSE_MIN_LINES = Number(siteConfig('CODE_COLLAPSE_MIN_LINES', 20))
  const codeBlocks = document.querySelectorAll('.code-toolbar')

  for (const codeBlock of codeBlocks) {
    try {
      if (codeBlock.closest('.collapse-wrapper')) {
        continue
      }

      const code = codeBlock.querySelector('code')
      if (!code) {
        continue
      }

      const className = code.getAttribute('class') || ''
      const languageMatch = className.match(/language-([\w-]+)/)
      const language = languageMatch ? languageMatch[1] : ''

      const text = code.textContent || ''
      const lineCount = text ? text.split('\n').length : 0

      // 方案 C：仅当代码行数超过阈值时才启用折叠
      if (lineCount && lineCount < COLLAPSE_MIN_LINES) {
        continue
      }

      const parent = codeBlock.parentNode
      if (!parent || !parent.contains(codeBlock)) {
        continue
      }

      const collapseWrapper = document.createElement('div')
      collapseWrapper.className = 'collapse-wrapper w-full py-2'

      const panelWrapper = document.createElement('div')
      panelWrapper.className = 'collapse-panel-wrapper'

      const header = document.createElement('button')
      header.type = 'button'
      header.className = 'collapse-header'

      const label = language
        ? `${language.toUpperCase()} · ${lineCount} lines`
        : `${lineCount} lines`

      header.innerHTML = `<span class="collapse-label">${label}</span><svg class="collapse-chevron" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6.293 6.293a1 1 0 0 1 1.414 0L10 8.586l2.293-2.293a1 1 0 0 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0l-3-3a1 1 0 0 1 0-1.414z" clip-rule="evenodd"/></svg>`

      const panel = document.createElement('div')
      panel.className = 'collapse-panel'

      panelWrapper.appendChild(header)
      panelWrapper.appendChild(panel)
      collapseWrapper.appendChild(panelWrapper)

      parent.insertBefore(collapseWrapper, codeBlock)
      panel.appendChild(codeBlock)

      function setExpanded(expanded) {
        panelWrapper.classList.toggle('is-expanded', expanded)
        panel.classList.toggle('is-expanded', expanded)
        header.setAttribute('aria-expanded', expanded ? 'true' : 'false')
        panel.style.maxHeight = expanded ? `${panel.scrollHeight}px` : '0px'
      }

      header.addEventListener('click', () => {
        const expanded = panelWrapper.classList.contains('is-expanded')
        setExpanded(!expanded)
      })

      setExpanded(Boolean(codeCollapseExpandDefault))
    } catch (err) {
      console.warn('[PrismMac] collapse code failed:', err)
    }
  }
}

/**
 * 将mermaid语言 渲染成图片
 */
const renderMermaid = mermaidCDN => {
  const articles = getNotionArticles()
  if (!articles || articles.length === 0) return

  let hasMermaidBlocks = false

  for (const article of articles) {
    const mermaidCodeBlocks = article.querySelectorAll(
      '.notion-code.language-mermaid'
    )
    for (const codeBlock of mermaidCodeBlocks) {
      const chart = codeBlock.querySelector('code')?.textContent
      if (!chart) continue
      hasMermaidBlocks = true
      let mermaidChart = codeBlock.querySelector('.mermaid')
      if (!mermaidChart) {
        mermaidChart = document.createElement('pre')
        mermaidChart.className = 'mermaid'
        mermaidChart.textContent = chart
        codeBlock.appendChild(mermaidChart)
      }
    }
  }

  if (!hasMermaidBlocks) return

  loadExternalResource(mermaidCDN, 'js')
    .then(() => {
      setTimeout(() => {
        try {
          const mermaid = window.mermaid
          if (!mermaid) return
          mermaid?.contentLoaded()
        } catch (err) {
          console.warn('[PrismMac] mermaid render failed:', err)
        }
      }, 60)
    })
    .catch(err => {
      console.warn('[PrismMac] mermaid load failed:', err)
    })
}

function renderPrismMac(codeLineNumbers) {
  const container = getNotionArticle()

  // Add line numbers
  if (codeLineNumbers) {
    const codeBlocks = container?.getElementsByTagName('pre')
    if (codeBlocks) {
      Array.from(codeBlocks).forEach(item => {
        if (!item.classList.contains('line-numbers')) {
          item.classList.add('line-numbers')
          item.style.whiteSpace = 'pre-wrap'
        }
      })
    }
  }
  // 重新渲染之前检查所有的多余text

  try {
    if (container && typeof Prism.highlightAllUnder === 'function') {
      Prism.highlightAllUnder(container)
    } else {
      Prism.highlightAll()
    }
  } catch (err) {
    console.warn('[PrismMac] prism highlight failed:', err)
  }

  const codeToolBars = container?.getElementsByClassName('code-toolbar')
  // Add pre-mac element for Mac Style UI
  if (codeToolBars) {
    Array.from(codeToolBars).forEach(item => {
      try {
        const existPreMac = item.getElementsByClassName('pre-mac')
        if (existPreMac.length < 1) {
          const preMac = document.createElement('div')
          preMac.classList.add('pre-mac')
          preMac.innerHTML = '<span></span><span></span><span></span>'
          item.appendChild(preMac)
        }
      } catch (err) {
        console.warn('[PrismMac] pre-mac failed:', err)
      }
    })
  }

  // 折叠代码行号bug
  if (codeLineNumbers) {
    return fixCodeLineStyle()
  }
  return () => {}
}

/**
 * 行号样式在首次渲染或被detail折叠后行高判断错误
 * 在此手动resize计算
 */
const fixCodeLineStyle = () => {
  const article = getNotionArticle()
  if (!article) {
    return () => {}
  }

  if (!Prism?.plugins?.lineNumbers?.resize) {
    return () => {}
  }

  const observer = new MutationObserver(mutationsList => {
    for (const m of mutationsList) {
      if (m.target.nodeName === 'DETAILS') {
        const preCodes = m.target.querySelectorAll('pre.notion-code')
        for (const preCode of preCodes) {
          try {
            Prism.plugins.lineNumbers.resize(preCode)
          } catch (e) {
            /* ignore */
          }
        }
      }
    }
  })
  observer.observe(article, {
    attributes: true,
    subtree: true
  })
  const timeoutId = setTimeout(() => {
    const preCodes = article.querySelectorAll('pre.notion-code')
    for (const preCode of preCodes) {
      try {
        Prism.plugins.lineNumbers.resize(preCode)
      } catch (e) {
        /* ignore */
      }
    }
  }, 10)

  return () => {
    clearTimeout(timeoutId)
    observer.disconnect()
  }
}

export default PrismMac
