// Provider settings kept by the existing encrypted per-agent environment store.
export const AUTH_MODE_ENV = 'AGORA_AUTH_MODE'
export type AuthMode = 'account' | 'api' | 'custom'
export function authMode(agentId: string, selected?: string): AuthMode {
  if (agentId.startsWith('deepseek~') && selected === 'custom') return 'custom'
  return selected === 'api' ? 'api' : 'account'
}
export const MANAGED_PROVIDER_ENV = 'AGORA_MANAGED_PROVIDER'
export const MANAGED_MODELS_ENV = 'AGORA_MANAGED_MODELS'
export const MANAGED_DEFAULT_ENV = 'AGORA_MANAGED_DEFAULT_MODEL'
export const MANAGED_CODEX_KEY = 'AGORA_CODEX_PROVIDER_KEY'
export interface ManagedProvider {
  key: string
  baseUrl?: string
  model: string
  models: string[]
}
