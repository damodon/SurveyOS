import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCampaigns, useDeleteCampaign, useLaunchCampaign } from '../hooks/useCampaigns.js'
import type { Campaign } from '@surveyos/shared'
import styles from './Campaigns.module.css'

const STATUS_COLOR: Record<string, string> = {
  draft:     'var(--text3)',
  scheduled: 'var(--warn)',
  sending:   'var(--accent3)',
  paused:    'var(--warn)',
  completed: 'var(--text2)',
}

const TYPE_ICON: Record<string, string> = {
  nps:          '◈',
  transactional:'📬',
  csat:         '★',
  ces:          '⚡',
  survey:       '◧',
}

export default function Campaigns() {
  const navigate = useNavigate()
  const { data: campaigns, isLoading } = useCampaigns()
  const deleteCampaign = useDeleteCampaign()
  const launchCampaign = useLaunchCampaign()
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>('all')

  const statuses = ['all', 'draft', 'sending', 'scheduled', 'paused', 'completed']
  const filtered = campaigns?.filter(c => filter === 'all' || c.status === filter) ?? []

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Campaigns</h1>
          <p className={styles.sub}>Send surveys to your audience</p>
        </div>
        <button className={styles.btnPrimary} onClick={() => navigate('/campaigns/new')}>
          + New Campaign
        </button>
      </div>

      <div className={styles.filters}>
        {statuses.map(s => (
          <button
            key={s}
            className={`${styles.filterBtn} ${filter === s ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className={styles.empty}>Loading…</div>
      ) : filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📬</span>
          <p className={styles.emptyTitle}>{filter === 'all' ? 'No campaigns yet' : `No ${filter} campaigns`}</p>
          <p className={styles.emptySub}>Create a campaign to start collecting responses</p>
          <button className={styles.btnPrimary} onClick={() => navigate('/campaigns/new')}>
            Create your first campaign
          </button>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map(c => (
            <CampaignRow
              key={c.id}
              campaign={c}
              onLaunch={() => launchCampaign.mutate(c.id)}
              onDelete={() => setConfirmDelete(c.id)}
            />
          ))}
        </div>
      )}

      {confirmDelete && (
        <div className={styles.overlay}>
          <div className={styles.dialog}>
            <h3 className={styles.dialogTitle}>Delete campaign?</h3>
            <p className={styles.dialogSub}>This action cannot be undone.</p>
            <div className={styles.dialogActions}>
              <button className={styles.btnDanger} onClick={() => { deleteCampaign.mutate(confirmDelete); setConfirmDelete(null) }}>
                Delete
              </button>
              <button className={styles.btnGhost} onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CampaignRow({ campaign: c, onLaunch, onDelete }: {
  campaign: Campaign
  onLaunch: () => void
  onDelete: () => void
}) {
  return (
    <div className={styles.row}>
      <span className={styles.rowIcon}>{TYPE_ICON[c.type] ?? '📬'}</span>
      <div className={styles.rowInfo}>
        <span className={styles.rowName}>{c.name}</span>
        <span className={styles.rowMeta}>
          <span style={{ color: STATUS_COLOR[c.status] ?? 'var(--text3)' }}>● {c.status}</span>
          {c.stats && (
            <>
              <span>·</span>
              <span>{c.stats.responded ?? 0} responses</span>
              {c.stats.npsScore != null && <span>· NPS {c.stats.npsScore.toFixed(0)}</span>}
            </>
          )}
        </span>
      </div>
      <div className={styles.rowActions}>
        {(c.status === 'draft' || c.status === 'paused') && (
          <button className={styles.btnPrimary} onClick={onLaunch}>Launch</button>
        )}
        <button className={styles.btnGhost} onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}
