import { MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { useTranslation } from 'react-i18next'
import type { PluginListContent, PluginViewRow } from '@shared/plugin-views'
import { Button } from '@renderer/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@renderer/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@renderer/components/ui/empty'
import { Glyph, MenuGlyph } from '@renderer/features/shell/glyph'
import { Badges, FootActions, ViewGlyph } from './parts'
import { VIEW_ICONS } from './icons'
import { busyKey, type ActionHandle } from './use-plugin-view'

function RowMenu({ row, handle }: { row: PluginViewRow; handle: ActionHandle }) {
  const { t } = useTranslation('plugin-views')
  const actions = row.actions ?? []
  return (
    <div className="kpv-row__more">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="quiet"
              size="icon-sm"
              aria-label={t('moreFor', { title: row.title })}
              title={t('more')}
            />
          }
        >
          <Glyph icon={MoreHorizontalIcon} size={15} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((action) => (
            <DropdownMenuItem
              key={action.id}
              variant={action.destructive ? 'destructive' : 'default'}
              disabled={action.disabled || handle.busy !== null}
              onClick={() => handle.run(action, { row: row.id })}
            >
              {action.icon && <MenuGlyph icon={VIEW_ICONS[action.icon]} />}
              {action.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function ListRow({ row, handle }: { row: PluginViewRow; handle: ActionHandle }) {
  const first = row.actions?.[0]
  const hasMeta = (row.badges && row.badges.length > 0) || Boolean(row.subtitle)
  const text = (
    <>
      <ViewGlyph icon={row.icon} />
      <span className="kpv-row__text">
        <span className="kpv-row__top">
          <span className="kpv-row__title">
            <span title={row.title} data-strike={row.strikethrough || undefined}>
              {row.title}
            </span>
          </span>
          {row.end && <span className="kpv-row__end">{row.end}</span>}
        </span>
        {hasMeta && (
          <span className="kpv-row__meta">
            <Badges badges={row.badges} />
            {row.subtitle && (
              <span
                className="kpv-row__sub"
                data-mono={row.mono || undefined}
                data-lines={row.subtitle.includes('\n') || undefined}
                title={row.subtitle}
              >
                {row.subtitle}
              </span>
            )}
          </span>
        )}
      </span>
    </>
  )
  return (
    <li className="kpv-row">
      {first ? (
        <button
          type="button"
          className="kpv-row__main focus-ring"
          disabled={first.disabled || handle.busy !== null}
          aria-busy={handle.busy === busyKey(first, { row: row.id }) || undefined}
          onClick={() => handle.run(first, { row: row.id })}
        >
          {text}
        </button>
      ) : (
        <div className="kpv-row__main">{text}</div>
      )}
      {(row.actions?.length ?? 0) > 1 && <RowMenu row={row} handle={handle} />}
    </li>
  )
}

/** Rows with a hairline between them; the first action of a row runs when it is clicked. */
export function ListBody({ view, handle }: { view: PluginListContent; handle: ActionHandle }) {
  const { t } = useTranslation('plugin-views')
  if (view.sections && view.sections.length > 0) {
    return (
      <div className="kpv-sections">
        {view.sections.map((section) => (
          <section key={section.id} className="kpv-section">
            <header className="kpv-section__head">
              <span className="kpv-section__title">{section.title}</span>
              {section.count && <span className="kpv-section__count">{section.count}</span>}
            </header>
            <div className="kpv-section__body">
              {section.rows.length === 0 ? (
                <div className="kpv-section__empty">
                  <span>{section.empty?.title ?? t('empty')}</span>
                  {section.empty?.description && <p>{section.empty.description}</p>}
                </div>
              ) : (
                <ul className="kpv-list">
                  {section.rows.map((row) => (
                    <ListRow key={row.id} row={row} handle={handle} />
                  ))}
                </ul>
              )}
              {section.truncated && (
                <p className="kpv-note">{t('truncated', { count: section.rows.length })}</p>
              )}
            </div>
          </section>
        ))}
        <FootActions actions={view.actions} handle={handle} />
      </div>
    )
  }
  return (
    <>
      {view.rows.length === 0 ? (
        <Empty className="kpv-state">
          <EmptyHeader>
            <EmptyTitle>{view.empty?.title ?? t('empty')}</EmptyTitle>
            {view.empty?.description && (
              <EmptyDescription>{view.empty.description}</EmptyDescription>
            )}
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="kpv-list-wrap">
          <div className="kpv-card">
            <ul className="kpv-list">
              {view.rows.map((row) => (
                <ListRow key={row.id} row={row} handle={handle} />
              ))}
            </ul>
          </div>
        </div>
      )}
      {view.truncated && <p className="kpv-note">{t('truncated', { count: view.rows.length })}</p>}
      <FootActions actions={view.actions} handle={handle} />
    </>
  )
}
