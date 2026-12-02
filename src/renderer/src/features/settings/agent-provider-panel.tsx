// Modular Agora provider-probe, auth-mode selector, and managed-key save helper.
// Kept separate from upstream `agents-section.tsx` to minimize merge conflicts.

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AgentStatus } from '@shared/agent-host'
import { AUTH_MODE_ENV, MANAGED_PROVIDER_ENV } from '@shared/provider-config'
import { errorMessage } from '@renderer/lib/host'
import { useHostScope } from '@renderer/stores/host-scope'
import { ControlError, SetButton, SettingSelect } from './controls'
import { DIALOG_MONO_FIELD } from './settings-dialog'
import { RowFrame, RowText } from './rows'

export interface KeyValue {
  baseUrl: string
  key: string
  model: string
  models?: string
}

export function ProviderApiKeyFields({
  status,
  value,
  onChange,
}: {
  status: AgentStatus
  value: KeyValue
  onChange: (value: KeyValue) => void
}) {
  const { t } = useTranslation('settings')
  const { request } = useHostScope()
  const custom = status.harnessId === 'deepseek' && status.apiKey?.authMode === 'custom'
  const providers = custom || (status.apiKey?.providers ?? false)
  const probeSupported = ['codex', 'antigravity', 'deepseek'].includes(status.harnessId)
  const [probing, setProbing] = useState<'models' | 'test' | null>(null)
  const [probeError, setProbeError] = useState<string | null>(null)
  const [probeOk, setProbeOk] = useState<string | null>(null)
  const ids = [
    ...new Set(
      (value.models ?? '')
        .split(/[,\n]+/)
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ]
  const update = (next: KeyValue) => {
    setProbeError(null)
    setProbeOk(null)
    onChange(next)
  }
  const probe = async (action: 'models' | 'test') => {
    if (probing || !value.key.trim()) return
    setProbing(action)
    setProbeError(null)
    setProbeOk(null)
    try {
      const models = await request('agents.probeApi', {
        agentId: status.id,
        key: value.key.trim(),
        action,
        ...(value.baseUrl.trim() ? { baseUrl: value.baseUrl.trim() } : {}),
        ...(value.model.trim() ? { model: value.model.trim() } : {}),
      })
      if (action === 'models') {
        onChange({
          ...value,
          models: models.join('\n'),
          model: models.includes(value.model) ? value.model : (models[0] ?? ''),
        })
        setProbeOk(t('agents.key.catalogOk', { count: models.length }))
      } else {
        setProbeOk(t('agents.key.testOk'))
      }
    } catch (e) {
      setProbeError(errorMessage(e))
    } finally {
      setProbing(null)
    }
  }
  return (
    <div className="kettu-sd__stack">
      {probeSupported && (
        <p className="kettu-sd__hint">
          {t(custom ? 'agents.key.thirdPartyApiHint' : 'agents.key.officialApiHint')}
        </p>
      )}
      <input
        id="agent-key"
        type="password"
        value={value.key}
        autoComplete="off"
        spellCheck={false}
        aria-label={t('agents.key.key')}
        placeholder={t('agents.key.key')}
        className={DIALOG_MONO_FIELD}
        disabled={probing !== null}
        onChange={(event) => update({ ...value, key: event.target.value, models: '', model: '' })}
      />
      {providers && (!probeSupported || custom) && (
        <>
          <input
            id="agent-base-url"
            value={value.baseUrl}
            autoComplete="off"
            spellCheck={false}
            aria-label={t('agents.key.baseUrl')}
            placeholder={t(
              status.harnessId === 'deepseek'
                ? 'agents.key.gatewayUrl'
                : 'agents.key.baseUrlOptional',
            )}
            className={DIALOG_MONO_FIELD}
            disabled={probing !== null}
            onChange={(event) =>
              update({ ...value, baseUrl: event.target.value, models: '', model: '' })
            }
          />
          {probeSupported && (
            <SetButton
              type="button"
              loading={probing === 'models'}
              disabled={!value.key.trim() || !value.baseUrl.trim() || probing !== null}
              onClick={() => void probe('models')}
            >
              {t('agents.key.fetchModels')}
            </SetButton>
          )}
          {probeSupported && (
            <input
              aria-label={t('agents.key.modelList')}
              placeholder={t('agents.key.modelList')}
              value={(value.models ?? '').replace(/\n/g, ', ')}
              className={DIALOG_MONO_FIELD}
              disabled={probing !== null}
              onChange={(event) => update({ ...value, models: event.target.value, model: '' })}
            />
          )}
          <input
            id="agent-model"
            value={value.model}
            autoComplete="off"
            spellCheck={false}
            aria-label={t('agents.key.model')}
            placeholder={t(
              status.harnessId === 'deepseek'
                ? 'agents.key.gatewayModel'
                : 'agents.key.modelOptional',
            )}
            className={DIALOG_MONO_FIELD}
            disabled={probing !== null}
            onChange={(event) => update({ ...value, model: event.target.value })}
          />
          {probeSupported && ids.length > 0 && (
            <SettingSelect
              label={t('agents.key.model')}
              value={value.model}
              options={ids.map((id) => ({ value: id, label: id }))}
              onChange={(model) => update({ ...value, model })}
              disabled={probing !== null}
            />
          )}
        </>
      )}
      {probeSupported && !custom && (
        <>
          <SetButton
            type="button"
            loading={probing === 'models'}
            disabled={!value.key.trim() || probing !== null}
            onClick={() => void probe('models')}
          >
            {t('agents.key.fetchModels')}
          </SetButton>
          {ids.length > 0 && (
            <SettingSelect
              label={t('agents.key.model')}
              value={value.model}
              options={ids.map((id) => ({ value: id, label: id }))}
              onChange={(model) => update({ ...value, model })}
              disabled={probing !== null}
            />
          )}
        </>
      )}
      {probeSupported && (
        <SetButton
          type="button"
          loading={probing === 'test'}
          disabled={
            !value.key.trim() ||
            !value.model.trim() ||
            (custom && !value.baseUrl.trim()) ||
            probing !== null
          }
          onClick={() => void probe('test')}
        >
          {t('agents.key.testModel')}
        </SetButton>
      )}
      {probeError && <ControlError error={probeError} />}
      {probeOk && <p className="kettu-sd__hint">{probeOk}</p>}
      {probeSupported && <p className="kettu-sd__hint">{t('agents.key.testNote')}</p>}
      {!probeSupported && (
        <p className="kettu-sd__hint">
          {t(
            providers
              ? 'agents.key.noteClaude'
              : status.harnessId === 'codebuddy'
                ? 'agents.key.noteCodebuddy'
                : status.harnessId === 'glm'
                  ? 'agents.key.noteGlm'
                  : 'agents.key.noteCodex',
            { command: status.cli?.command ?? '' },
          )}
        </p>
      )}
    </div>
  )
}

export function AuthModeRow({ status }: { status: AgentStatus }) {
  const { api } = useHostScope()
  const { t } = useTranslation('settings')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const mode = status.apiKey?.authMode
  if (!mode) return null
  const options = [
    { value: 'account', label: t('agents.key.accountMode') },
    { value: 'api', label: t('agents.key.officialApi') },
    ...(status.harnessId === 'deepseek' && !status.isDefault
      ? [{ value: 'custom', label: t('agents.key.thirdPartyApi') }]
      : []),
  ]
  const change = async (next: string) => {
    if (busy || next === mode) return
    setBusy(true)
    setError(null)
    try {
      await api.setAgentEnv(status.id, AUTH_MODE_ENV, next)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setBusy(false)
    }
  }
  return (
    <RowFrame
      text={
        <RowText
          name={t('agents.key.authMode')}
          description={t(
            mode === 'custom'
              ? 'agents.key.thirdPartyApiHint'
              : mode === 'api'
                ? 'agents.key.officialApiHint'
                : 'agents.key.accountMode',
          )}
        />
      }
    >
      <ControlError error={error} />
      <SettingSelect
        label={t('agents.key.authMode')}
        value={mode}
        options={options}
        disabled={busy}
        onChange={(next) => void change(next)}
      />
    </RowFrame>
  )
}

export async function saveProviderKey(
  request: ReturnType<typeof useHostScope>['request'],
  api: ReturnType<typeof useHostScope>['api'],
  status: AgentStatus,
  value: KeyValue,
  t: (key: string, opts?: Record<string, unknown>) => string,
): Promise<void> {
  const supported = ['codex', 'antigravity', 'deepseek'].includes(status.harnessId)
  const custom = status.harnessId === 'deepseek' && status.apiKey?.authMode === 'custom'
  const key = value.key.trim()
  const baseUrl = value.baseUrl.trim()
  const model = value.model.trim()
  const models = (value.models ?? '').trim()
  if (custom && (!baseUrl || !model)) {
    throw new Error(t('agents.key.missingGatewayFields'))
  }
  if (status.harnessId === 'antigravity' || status.harnessId === 'codex') {
    if (!model) {
      const ids = await request('agents.probeApi', { agentId: status.id, key, action: 'models' })
      throw new Error(t('agents.key.selectDefaultModel', { count: ids.length }))
    }
    const ids = await request('agents.probeApi', {
      agentId: status.id,
      key,
      action: 'validate',
      model,
      models: models || model,
    })
    await api.setAgentEnv(status.id, MANAGED_PROVIDER_ENV, JSON.stringify({ key, model, models: ids }))
    return
  }
  const includeProvider = custom || (!supported && status.apiKey?.providers)
  await request('agents.setApiKey', {
    agentId: status.id,
    key,
    ...(includeProvider && baseUrl ? { baseUrl } : {}),
    ...(includeProvider && model ? { model } : {}),
    ...(includeProvider && models ? { models } : {}),
  })
}
