import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForms, useCreateForm, useDeleteForm } from '../hooks/useForms.js'
import type { Form } from '@surveyos/shared'
import styles from './Forms.module.css'

export default function Forms() {
  const navigate = useNavigate()
  const { data: forms, isLoading } = useForms()
  const createForm = useCreateForm()
  const deleteForm = useDeleteForm()
  const [creating, setCreating] = useState(false)
  const [title, setTitle] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    const form = await createForm.mutateAsync({ title: title.trim(), description: '' })
    navigate(`/forms/${form.id}`)
  }

  const handleDelete = async (id: string) => {
    await deleteForm.mutateAsync(id)
    setConfirmDelete(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Forms</h1>
          <p className={styles.sub}>Build and manage your survey forms</p>
        </div>
        <button className={styles.btnPrimary} onClick={() => setCreating(true)}>
          + New Form
        </button>
      </div>

      {creating && (
        <div className={styles.createCard}>
          <form onSubmit={handleCreate} className={styles.createForm}>
            <input
              className={styles.input}
              placeholder="Form title…"
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoFocus
            />
            <button className={styles.btnPrimary} type="submit" disabled={createForm.isPending}>
              {createForm.isPending ? 'Creating…' : 'Create'}
            </button>
            <button type="button" className={styles.btnGhost} onClick={() => { setCreating(false); setTitle('') }}>
              Cancel
            </button>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className={styles.empty}>Loading…</div>
      ) : forms?.length === 0 ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>◧</span>
          <p className={styles.emptyTitle}>No forms yet</p>
          <p className={styles.emptySub}>Create your first form to get started</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {forms?.map(form => (
            <FormCard
              key={form.id}
              form={form}
              onEdit={() => navigate(`/forms/${form.id}`)}
              onDelete={() => setConfirmDelete(form.id)}
            />
          ))}
        </div>
      )}

      {confirmDelete && (
        <div className={styles.overlay}>
          <div className={styles.dialog}>
            <h3 className={styles.dialogTitle}>Delete form?</h3>
            <p className={styles.dialogSub}>This action cannot be undone.</p>
            <div className={styles.dialogActions}>
              <button className={styles.btnDanger} onClick={() => handleDelete(confirmDelete)}>Delete</button>
              <button className={styles.btnGhost} onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FormCard({ form, onEdit, onDelete }: { form: Form; onEdit: () => void; onDelete: () => void }) {
  const statusColor: Record<string, string> = {
    draft: 'var(--text3)',
    live:  'var(--accent3)',
    closed: 'var(--text3)',
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>◧</span>
        <span className={styles.cardStatus} style={{ color: statusColor[form.status] ?? 'var(--text3)' }}>
          ● {form.status}
        </span>
      </div>
      <h3 className={styles.cardTitle}>{form.title}</h3>
      {form.description && <p className={styles.cardDesc}>{form.description}</p>}
      <div className={styles.cardMeta}>
        <span>{form.questions?.length ?? 0} questions</span>
        <span>{new Date(form.updatedAt).toLocaleDateString()}</span>
      </div>
      <div className={styles.cardActions}>
        <button className={styles.btnPrimary} onClick={onEdit}>Edit</button>
        <button className={styles.btnGhost} onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}
