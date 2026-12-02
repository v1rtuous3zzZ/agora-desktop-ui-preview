// The Kettu wordmark and how it pairs with the icon, whose drawing is tools/brand/fox.mjs. The
// renderer draws the lockup through components/brand.tsx; tools/brand builds the images from both.

/**
 * "Agora" in custom vector lettering at a font size of 100, tracked -1%, as outlines so it needs no
 * font. The baseline is y = 0.
 */
export const WORDMARK = {
  path: "M0 0L29 -72H42L71 0H59L51 -20H19L11 0ZM23 -30H47L35 -60Z M79 -26Q79 -54 105 -54Q120 -54 128 -44V-52H138V-3Q138 22 110 22Q94 22 83 13L89 5Q99 13 110 13Q128 13 128 -3V-8Q119 2 105 2Q79 2 79 -26ZM90 -26Q90 -8 108 -8Q128 -8 128 -26Q128 -44 108 -44Q90 -44 90 -26Z M148 -26Q148 -54 176 -54Q204 -54 204 -26Q204 2 176 2Q148 2 148 -26ZM159 -26Q159 -8 176 -8Q193 -8 193 -26Q193 -44 176 -44Q159 -44 159 -26Z M214 0V-52H225V-43Q233 -55 249 -53V-42Q225 -45 225 -25V0Z M256 -13Q256 -30 279 -30H293V-34Q293 -45 279 -45Q267 -45 260 -39L255 -47Q267 -54 280 -54Q304 -54 304 -34V0H294V-8Q285 2 272 2Q256 2 256 -13ZM267 -13Q267 -7 277 -7Q293 -7 293 -22H280Q267 -22 267 -13Z",
  advance: 310,
  // The font's typographic ascent and descent, which place the baseline in a line box.
  ascent: 106.6,
  descent: 30,
}

const FONT_SIZE = 100

export const APP_NAME = 'Agora'
export const SKILL_PREFIX = 'agora'

/**
 * Agora-only i18n keys overlaid at runtime so upstream `src/shared/locales/*` stay untouched.
 */
export const AGORA_LOCALE_OVERLAY = {
  en: {
    host: {
      apiKey: {
        gatewayFields: 'For a custom DeepSeek API, fill in both Base URL and Model.',
      },
    },
    routines: {
      pause: {
        left: "{{agent}}'s {{limit}} limit has {{percent}}% left",
        limitLeft: 'The {{limit}} limit has {{percent}}% left.',
      },
    },
    settings: {
      agents: {
        signInTerminal: 'Sign in in terminal',
        add: {
          loginKeyHintGemini: 'An official Google Gemini API key.',
        },
        key: {
          noteDeepSeek:
            'Leave Base URL and Model empty for the official API. Enter both for an OpenAI Chat Completions-compatible gateway. DSH stores the key separately and runs the model; Agora never sends model requests itself.',
          gatewayUrl: 'Base URL (e.g. https://gateway.example/v1)',
          gatewayModel: 'Model ID (required with Base URL)',
          fetchModels: 'Fetch models',
          modelList: 'Model IDs (one per line)',
          catalogOk: 'Fetched {{count}} models',
          testOk: 'Model request succeeded',
          testModel: 'Test model',
          testNote:
            'Fetching the list does not generate output; testing sends one small inference request.',
          officialApi: 'Official API',
          thirdPartyApi: 'Third-party API',
          officialApiHint: 'Use an API key from the official provider.',
          thirdPartyApiHint: 'Configure an independent endpoint and model catalog.',
          accountMode: 'Account sign-in',
          authMode: 'Authentication',
          authBusy: 'Switch authentication after the active turn finishes.',
          thirdPartyAgents: 'Third-party Agents',
          addThirdParty: 'Add third-party Agent',
          isolatedHint: 'Configure an independent API without changing your DeepSeek account.',
          modelsLabel: 'Models',
          modelsManualHint: 'Fetch models or enter model IDs, separated by commas.',
          modelIdPlaceholder: 'Enter model ID',
          defaultModelLabel: 'Default model',
          missingGatewayFields: 'Base URL and default model are required for a third-party API',
          selectDefaultModel:
            'Fetch models and select a default model before saving ({{count}} available)',
        },
        color: {
          none: 'None',
        },
      },
    },
  },
  'zh-CN': {
    host: {
      apiKey: {
        gatewayFields: '使用 DeepSeek 第三方 API 时，必须同时填写 Base URL 和模型 ID。',
      },
    },
    routines: {
      pause: {
        left: '{{agent}} 的限额剩余 {{percent}}%（{{limit}}）',
        limitLeft: '限额剩余 {{percent}}%（{{limit}}）。',
      },
    },
    settings: {
      agents: {
        signInTerminal: '在终端中登录',
        add: {
          loginKeyHintGemini: 'Google Gemini 官方 API key。',
        },
        key: {
          noteDeepSeek:
            'Base URL 和模型留空使用官方 API；填写两项则使用兼容 OpenAI Chat Completions 的第三方 API。密钥由 DSH 独立保存，Agora 不直接调用模型。',
          gatewayUrl: 'Base URL（例如 https://gateway.example/v1）',
          gatewayModel: '模型 ID（填写 Base URL 时必填）',
          fetchModels: '获取模型列表',
          modelList: '模型列表（每行一个 Model ID）',
          catalogOk: '已获取 {{count}} 个模型',
          testOk: '模型请求成功',
          testModel: '测试模型',
          testNote: '获取列表不消耗模型额度；测试会发起一次最小推理请求。',
          officialApi: '官方 API',
          thirdPartyApi: '第三方 API',
          officialApiHint: '使用官方服务的 API Key。',
          thirdPartyApiHint: '自定义服务地址和模型目录。',
          accountMode: '账号登录',
          authMode: '认证方式',
          authBusy: '当前任务结束后才能切换认证方式。',
          thirdPartyAgents: '第三方 Agent',
          addThirdParty: '添加第三方 Agent',
          isolatedHint: '独立配置 API，不影响 DeepSeek 官方账号。',
          modelsLabel: '模型列表',
          modelsManualHint: '获取模型或手动填写 Model ID，多个模型用逗号分隔。',
          modelIdPlaceholder: '输入 Model ID',
          defaultModelLabel: '默认模型',
          missingGatewayFields: '第三方 API 必须同时填写 Base URL 和默认模型。',
          selectDefaultModel: '请先获取模型列表并选择默认模型（可用 {{count}} 个）',
        },
        color: {
          none: '无',
        },
      },
    },
  },
} as const

/**
 * Rebrands user-visible UI strings to Agora without touching upstream locale JSON files.
 * Preserves protocol identifiers (e.g. `read_kettu_guide`, `kettu.use`, `KETTU_*`).
 */
export function rebrandVisibleText(text: string, locale: string): string {
  let out = text
  if (out.includes('Kettu') || out.includes('kettu') || out.includes('KETTU')) {
    out = out
      .replace(/https:\/\/kettu\.sh\/pair/g, 'agora://pair')
      .replace(/\.kettu\//g, '.agora/')
      .replace(/\bkettu-relay\b/g, 'agora-relay')
      .replace(/\bkettu-bots\b/g, 'agora-bots')
      .replace(/\bkettu (pair|CLI|update|run|service)\b/g, 'agora $1')
      .replace(/\bkettu 命令行/g, 'agora 命令行')
      .replace(/\bkettu · /g, 'agora · ')
      .replace(/(?<![A-Za-z0-9_-])KETTU(?![A-Za-z0-9_-])/g, APP_NAME.toUpperCase())
      .replace(/(?<![A-Za-z0-9_.-])Kettu(?![A-Za-z0-9_-]|(?:\.[A-Za-z0-9_]))/g, APP_NAME)
  }
  if (locale === 'zh-CN' && out.includes('智能体')) {
    out = out.replace(/子智能体/g, '子 Agent').replace(/智能体/g, 'Agent')
  }
  return out
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function transformNode(value: unknown, locale: string): unknown {
  if (typeof value === 'string') return rebrandVisibleText(value, locale)
  if (Array.isArray(value)) return value.map((item) => transformNode(item, locale))
  if (!isPlainObject(value)) return value
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(value)) out[k] = transformNode(v, locale)
  return out
}

function mergeOverlay(
  target: Record<string, unknown>,
  overlay: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...target }
  for (const [k, v] of Object.entries(overlay)) {
    const existing = out[k]
    if (isPlainObject(existing) && isPlainObject(v)) out[k] = mergeOverlay(existing, v)
    else out[k] = v
  }
  return out
}

/** Transforms an i18next resource bundle to Agora branding and overlays Agora-only keys. */
export function rebrandResources<T extends Record<string, Record<string, unknown>>>(
  resources: T,
): T {
  const out: Record<string, Record<string, unknown>> = {}
  for (const [locale, namespaces] of Object.entries(resources)) {
    const mapped: Record<string, unknown> = {}
    const localeOverlay = (
      AGORA_LOCALE_OVERLAY as Record<string, Record<string, Record<string, unknown>>>
    )[locale]
    for (const [ns, data] of Object.entries(namespaces)) {
      const transformed = transformNode(data, locale)
      const nsOverlay = localeOverlay?.[ns]
      mapped[ns] =
        nsOverlay && isPlainObject(transformed) ? mergeOverlay(transformed, nsOverlay) : transformed
    }
    out[locale] = mapped
  }
  return out as T
}

export type LockupLayout = 'horizontal' | 'vertical'

export interface LockupGeometry {
  width: number
  height: number
  /** The icon's square canvas, transparent margin included, placed in the lockup. */
  icon: { x: number; y: number; size: number }
  /** Where the wordmark's origin, its baseline at the left edge, sits. */
  text: { x: number; y: number }
}

// The wordmark sits in a line box one font size tall, as text with a line height of 1 does.
function baselineInLineBox(top: number): number {
  const content = WORDMARK.ascent + WORDMARK.descent
  return top + (FONT_SIZE - content) / 2 + WORDMARK.ascent
}

/**
 * The fixed lockups at a font size of 100. Horizontal: the icon is 1.6 font sizes square, 0.4 from
 * the wordmark, both centred vertically. Vertical: 3 square, 0.5 above the wordmark.
 */
export function lockupGeometry(layout: LockupLayout): LockupGeometry {
  if (layout === 'horizontal') {
    const size = 1.6 * FONT_SIZE
    const height = Math.max(size, FONT_SIZE)
    const textX = size + 0.4 * FONT_SIZE
    return {
      width: textX + WORDMARK.advance,
      height,
      icon: { x: 0, y: (height - size) / 2, size },
      text: { x: textX, y: baselineInLineBox((height - FONT_SIZE) / 2) },
    }
  }
  const size = 3 * FONT_SIZE
  const width = Math.max(size, WORDMARK.advance)
  const textTop = size + 0.5 * FONT_SIZE
  return {
    width,
    height: textTop + FONT_SIZE,
    icon: { x: (width - size) / 2, y: 0, size },
    text: { x: (width - WORDMARK.advance) / 2, y: baselineInLineBox(textTop) },
  }
}
