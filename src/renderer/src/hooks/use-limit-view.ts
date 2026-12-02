import type { LimitView } from '@renderer/lib/plan-limit'

/** Agora always displays remaining plan limits. */
export function useLimitView(): LimitView {
  return 'left'
}
