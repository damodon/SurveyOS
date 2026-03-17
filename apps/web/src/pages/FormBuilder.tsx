import { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm, useUpdateForm, useSaveQuestions, usePublishForm } from '../hooks/useForms.js'
import type { Question, QuestionType } from '@surveyos/shared'
import styles from './FormBuilder.module.css'

const QUESTION_TYPES: { type: QuestionType; icon: string; label: string }[] = [
  { type: 'short-text',    icon: '▭',  label: 'Short text' },
  { type: 'long-text',     icon: '▬',  label: 'Long text' },
  { type: 'email',         icon: '@',  label: 'Email' },
  { type: 'number',        icon: '#',  label: 'Number' },
  { type: 'phone',         icon: '☎',  label: 'Phone' },
  { type: 'name',          icon: '◻',  label: 'Name' },
  { type: 'address',       icon: '⌂',  label: 'Address' },
  { type: 'date',          icon: '📅', label: 'Date' },
  { type: 'time',          icon: '◷',  label: 'Time' },
  { type: 'single-choice', icon: '◎',  label: 'Single choice' },
  { type: 'multi-choice',  icon: '☑',  label: 'Multi choice' },
  { type: 'dropdown',      icon: '▾',  label: 'Dropdown' },
  { type: 'ranking',       icon: '⇅',  label: 'Ranking' },
  { type: 'image-choice',  icon: '⊡',  label: 'Image choice' },
  { type: 'nps',           icon: '◈',  label: 'NPS' },
  { type: 'star-rating',   icon: '★',  label: 'Star rating' },
  { type: 'numeric-rating',icon: '◫',  label: 'Numeric rating' },
  { type: 'slider',        icon: '◁▶', label: 'Slider' },
  { type: 'matrix',        icon: '⊞',  label: 'Matrix' },
  { type: 'likert',        icon: '≡',  label: 'Likert' },
  { type: 'file-upload',   icon: '⬆',  label: 'File upload' },
  { type: 'signature',     icon: '✑',  label: 'Signature' },
  { type: 'statement',     icon: '❝',  label: 'Statement' },
  { type: 'section-break', icon: '—',  label: 'Section break' },
  { type: 'page-break',    icon: '⋯',  label: 'Page break' },
]

type Mode = 'build' | 'preview' | 'logic'

export default function FormBuilder() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: form, isLoading } = useForm(id!)
  const updateForm = useUpdateForm(id!)
  const saveQuestions = useSaveQuestions(id!)
  const publishForm = usePublishForm()

  const [mode, setMode] = useState<Mode>('build')
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const [questions, setQuestions] = useState<Omit<Question, 'formId'>[]>([])
  const [synced, setSynced] = useState(false)
  const [showTypes, setShowTypes] = useState(false)
  const [saving, setSaving] = useState(false)
  const [titleEdit, setTitleEdit] = useState(false)

  if (form && !synced) {
    setQuestions(form.questions ?? [])
    setSynced(true)
  }

  const addQuestion = useCallback((type: QuestionType) => {
    const q: Omit<Question, 'formId'> = {
      id: crypto.randomUUID(),
      type,
      question: '',
      required: false,
      hidden: false,
      position: questions.length,
    }
    setQuestions(qs => [...qs, q])
    setSelectedIdx(questions.length)
    setShowTypes(false)
  }, [questions.length])

  const updateQuestion = useCallback((idx: number, patch: Partial<Omit<Question, 'formId'>>) => {
    setQuestions(qs => qs.map((q, i) => i === idx ? { ...q, ...patch } : q))
  }, [])

  const deleteQuestion = useCallback((idx: number) => {
    setQuestions(qs => qs.filter((_, i) => i !== idx))
    setSelectedIdx(null)
  }, [])

  const moveQuestion = useCallback((from: number, to: number) => {
    setQuestions(qs => {
      const arr = [...qs]
      const [item] = arr.splice(from, 1)
      arr.splice(to, 0, item)
      return arr.map((q, i) => ({ ...q, position: i }))
    })
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await saveQuestions.mutateAsync(questions.map((q, i) => ({ ...q, position: i })))
    } finally {
      setSaving(false)
    }
  }

  const handlePublish = async () => {
    await handleSave()
    await publishForm.mutateAsync(id!)
  }

  const selectedQ = selectedIdx !== null ? questions[selectedIdx] : null

  if (isLoading) return <div className={styles.loading}>Loading…</div>
  if (!form) return <div className={styles.loading}>Form not found</div>

  return (
    <div className={styles.builder}>
      <div className={styles.topbar}>
        <button className={styles.backBtn} onClick={() => navigate('/forms')}>‹ Forms</button>
        {titleEdit ? (
          <input
            className={styles.titleInput}
            value={form.title}
            onChange={e => updateForm.mutate({ title: e.target.value })}
            onBlur={() => setTitleEdit(false)}
            autoFocus
          />
        ) : (
          <button className={styles.titleBtn} onClick={() => setTitleEdit(true)}>{form.title}</button>
        )}
        <div className={styles.modes}>
          {(['build', 'preview', 'logic'] as Mode[]).map(m => (
            <button key={m} className={`${styles.modeBtn} ${mode === m ? styles.modeBtnActive : ''}`} onClick={() => setMode(m)}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
        <div className={styles.topActions}>
          <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button className={styles.publishBtn} onClick={handlePublish} disabled={publishForm.isPending}>
            {form.status === 'live' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      {mode === 'build' && (
        <div className={styles.canvas}>
          <div className={styles.questionList}>
            {questions.length === 0 && (
              <div className={styles.emptyList}><p>Add your first question</p></div>
            )}
            {questions.map((q, i) => (
              <QuestionRow
                key={q.id}
                q={q}
                index={i}
                selected={selectedIdx === i}
                onSelect={() => setSelectedIdx(i)}
                onMove={moveQuestion}
              />
            ))}
            <button className={styles.addBtn} onClick={() => setShowTypes(v => !v)}>
              + Add question
            </button>
            {showTypes && (
              <div className={styles.typeGrid}>
                {QUESTION_TYPES.map(t => (
                  <button key={t.type} className={styles.typeItem} onClick={() => addQuestion(t.type)}>
                    <span className={styles.typeIcon}>{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.rightPanel}>
            {selectedQ ? (
              <QuestionEditor
                q={selectedQ}
                onChange={patch => updateQuestion(selectedIdx!, patch)}
                onDelete={() => deleteQuestion(selectedIdx!)}
              />
            ) : (
              <div className={styles.noneSelected}><p>Select a question to edit</p></div>
            )}
          </div>
        </div>
      )}

      {mode === 'preview' && (
        <div className={styles.preview}>
          <div className={styles.previewCard}>
            <h2 className={styles.previewTitle}>{form.title}</h2>
            {form.description && <p className={styles.previewDesc}>{form.description}</p>}
            {questions.map((q, i) => (
              <div key={q.id} className={styles.previewQuestion}>
                <label className={styles.previewLabel}>
                  {i + 1}. {q.question || <em>Untitled question</em>}
                  {q.required && <span className={styles.required}> *</span>}
                </label>
                {q.hint && <p className={styles.previewHint}>{q.hint}</p>}
                <PreviewInput q={q} />
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'logic' && (
        <div className={styles.logicEmpty}>
          <span className={styles.logicIcon}>⤷</span>
          <p className={styles.logicTitle}>Conditional logic</p>
          <p className={styles.logicSub}>Select a question in Build mode, then configure jump logic here.</p>
        </div>
      )}
    </div>
  )
}

function QuestionRow({
  q, index, selected, onSelect, onMove,
}: {
  q: Omit<Question, 'formId'>
  index: number
  selected: boolean
  onSelect: () => void
  onMove: (from: number, to: number) => void
}) {
  const typeInfo = QUESTION_TYPES.find(t => t.type === q.type)
  return (
    <div
      className={`${styles.qRow} ${selected ? styles.qRowSelected : ''}`}
      onClick={onSelect}
      draggable
      onDragStart={e => e.dataTransfer.setData('text/plain', String(index))}
      onDragOver={e => e.preventDefault()}
      onDrop={e => {
        const from = parseInt(e.dataTransfer.getData('text/plain'))
        if (from !== index) onMove(from, index)
      }}
    >
      <span className={styles.qHandle}>⋮⋮</span>
      <span className={styles.qTypeIcon}>{typeInfo?.icon ?? '?'}</span>
      <span className={styles.qTitle}>{q.question || <em className={styles.qTitleEmpty}>Untitled</em>}</span>
      {q.required && <span className={styles.qRequired}>*</span>}
    </div>
  )
}

function QuestionEditor({
  q, onChange, onDelete,
}: {
  q: Omit<Question, 'formId'>
  onChange: (patch: Partial<Omit<Question, 'formId'>>) => void
  onDelete: () => void
}) {
  const typeInfo = QUESTION_TYPES.find(t => t.type === q.type)

  return (
    <div className={styles.editor}>
      <div className={styles.editorHeader}>
        <span className={styles.editorType}>{typeInfo?.icon} {typeInfo?.label}</span>
        <button className={styles.deleteBtn} onClick={onDelete} title="Delete question">✕</button>
      </div>

      <div className={styles.editorField}>
        <label className={styles.editorLabel}>Question text</label>
        <input
          className={styles.editorInput}
          value={q.question ?? ''}
          onChange={e => onChange({ question: e.target.value })}
          placeholder="Ask a question…"
        />
      </div>

      <div className={styles.editorField}>
        <label className={styles.editorLabel}>Hint / helper text</label>
        <input
          className={styles.editorInput}
          value={q.hint ?? ''}
          onChange={e => onChange({ hint: e.target.value })}
          placeholder="Optional hint…"
        />
      </div>

      {(q.type === 'single-choice' || q.type === 'multi-choice' || q.type === 'dropdown' || q.type === 'ranking' || q.type === 'image-choice') && (
        <ChoicesEditor
          choices={q.opts ?? []}
          onChange={opts => onChange({ opts })}
        />
      )}

      {(q.type === 'matrix' || q.type === 'likert') && (
        <>
          <ChoicesEditor
            label="Rows"
            choices={q.rows ?? []}
            onChange={rows => onChange({ rows })}
          />
          <ChoicesEditor
            label="Columns"
            choices={q.cols ?? []}
            onChange={cols => onChange({ cols })}
          />
        </>
      )}

      {(q.type === 'star-rating' || q.type === 'numeric-rating' || q.type === 'slider') && (
        <div className={styles.editorField}>
          <label className={styles.editorLabel}>Max value</label>
          <input
            className={styles.editorInput}
            type="number"
            min={2}
            max={10}
            value={q.max ?? 5}
            onChange={e => onChange({ max: Number(e.target.value) })}
          />
        </div>
      )}

      <label className={styles.toggle}>
        <input type="checkbox" checked={q.required} onChange={e => onChange({ required: e.target.checked })} />
        Required
      </label>
    </div>
  )
}

function ChoicesEditor({ choices, onChange, label = 'Choices' }: { choices: string[]; onChange: (c: string[]) => void; label?: string }) {
  return (
    <div className={styles.editorField}>
      <label className={styles.editorLabel}>{label}</label>
      {choices.map((c, i) => (
        <div key={i} className={styles.choiceRow}>
          <input
            className={styles.editorInput}
            value={c}
            onChange={e => {
              const updated = [...choices]
              updated[i] = e.target.value
              onChange(updated)
            }}
            placeholder={`Option ${i + 1}`}
          />
          <button className={styles.removeChoice} onClick={() => onChange(choices.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      <button className={styles.addChoice} onClick={() => onChange([...choices, ''])}>+ Add option</button>
    </div>
  )
}

function PreviewInput({ q }: { q: Omit<Question, 'formId'> }) {
  if (q.type === 'long-text') return <textarea className={styles.previewInput} placeholder={q.hint ?? ''} rows={3} />
  if (q.type === 'single-choice' || q.type === 'multi-choice') {
    const opts = q.opts ?? ['Option A', 'Option B', 'Option C']
    const inputType = q.type === 'multi-choice' ? 'checkbox' : 'radio'
    return (
      <div className={styles.previewChoices}>
        {opts.map((c, i) => (
          <label key={i} className={styles.previewChoice}>
            <input type={inputType} name={q.id} /> {c}
          </label>
        ))}
      </div>
    )
  }
  if (q.type === 'nps' || q.type === 'numeric-rating') {
    const max = q.max ?? (q.type === 'nps' ? 10 : 5)
    const start = q.type === 'nps' ? 0 : 1
    return (
      <div className={styles.previewScale}>
        {Array.from({ length: max - start + 1 }, (_, i) => (
          <button key={i} className={styles.previewScaleBtn}>{start + i}</button>
        ))}
      </div>
    )
  }
  if (q.type === 'star-rating') {
    const max = q.max ?? 5
    return (
      <div className={styles.previewScale}>
        {Array.from({ length: max }, (_, i) => (
          <button key={i} className={styles.previewScaleBtn}>★</button>
        ))}
      </div>
    )
  }
  if (q.type === 'dropdown') {
    return (
      <select className={styles.previewInput}>
        <option value="">Choose an option…</option>
        {(q.opts ?? []).map((c, i) => <option key={i}>{c}</option>)}
      </select>
    )
  }
  if (q.type === 'slider') {
    return <input type="range" min={q.min ?? 0} max={q.max ?? 100} step={q.step ?? 1} style={{ width: '100%', accentColor: 'var(--accent)' }} />
  }
  if (q.type === 'statement' || q.type === 'section-break' || q.type === 'page-break') {
    return <p className={styles.previewStatement}>{q.text ?? q.desc ?? ''}</p>
  }
  return <input className={styles.previewInput} type="text" placeholder={q.hint ?? 'Your answer…'} />
}
