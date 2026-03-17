import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCreateCampaign } from '../hooks/useCampaigns.js'
import { useForms } from '../hooks/useForms.js'
import type { CampaignType, CreateCampaignInput } from '@surveyos/shared'
import styles from './CampaignNew.module.css'

type Step = 'type' | 'form' | 'audience' | 'schedule' | 'review'

const CAMPAIGN_TYPES: { type: CampaignType; icon: string; label: string; desc: string }[] = [
  { type: 'nps',           icon: '◈',  label: 'NPS',           desc: 'Measure customer loyalty with Net Promoter Score' },
  { type: 'csat',          icon: '★',  label: 'CSAT',          desc: 'Customer satisfaction after an interaction' },
  { type: 'ces',           icon: '⚡', label: 'CES',           desc: 'Customer effort score for support & onboarding' },
  { type: 'transactional', icon: '📬', label: 'Transactional', desc: 'Triggered surveys after purchases or events' },
  { type: 'survey',        icon: '◧',  label: 'Survey',        desc: 'Full-length custom survey campaign' },
]

const STEPS: Step[] = ['type', 'form', 'audience', 'schedule', 'review']
const STEP_LABEL: Record<Step, string> = {
  type:     'Campaign type',
  form:     'Choose form',
  audience: 'Audience',
  schedule: 'Schedule',
  review:   'Review',
}

export default function CampaignNew() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const createCampaign = useCreateCampaign()
  const { data: forms } = useForms()

  const [step, setStep] = useState<Step>('type')
  const [campaignType, setCampaignType] = useState<CampaignType | null>(
    searchParams.get('type') as CampaignType | null
  )
  const [formId, setFormId] = useState<string>('')
  const [name, setName] = useState('')
  const [audienceEmails, setAudienceEmails] = useState('')
  const [subject, setSubject] = useState('')
  const [fromName, setFromName] = useState('')
  const [sendAt, setSendAt] = useState('')

  const stepIndex = STEPS.indexOf(step)

  const canAdvance = () => {
    if (step === 'type') return !!campaignType
    if (step === 'form') return !!formId && !!name.trim()
    return true
  }

  const handleNext = () => {
    const next = STEPS[stepIndex + 1]
    if (next) setStep(next)
  }

  const handleBack = () => {
    const prev = STEPS[stepIndex - 1]
    if (prev) setStep(prev)
  }

  const handleCreate = async () => {
    if (!campaignType || !formId) return
    const customEmails = audienceEmails
      .split(/[\n,]+/)
      .map(e => e.trim())
      .filter(Boolean)

    const input: CreateCampaignInput = {
      name: name.trim(),
      type: campaignType,
      formId,
      emailConfig: {
        subjectLine: subject || 'We value your feedback',
        fromName: fromName || 'SurveyOS',
        brandColor: '#4f7cff',
        customDomain: null,
        ampEnabled: false,
        brandLogoUrl: null,
      },
      audienceConfig: customEmails.length
        ? { segment: 'custom', customEmails, cooldownDays: 90, maxSendsPerContact: 1, honorUnsubscribes: true }
        : undefined,
      scheduleConfig: sendAt
        ? { sendAt, sendTimeStrategy: 'fixed', sendTimeFixed: sendAt, timezoneAware: true, recurrence: 'one_time' }
        : undefined,
    }
    await createCampaign.mutateAsync(input)
    navigate('/campaigns')
  }

  return (
    <div className={styles.page}>
      {/* Stepper */}
      <div className={styles.stepper}>
        {STEPS.map((s, i) => (
          <div key={s} className={`${styles.stepItem} ${i <= stepIndex ? styles.stepItemActive : ''}`}>
            <span className={styles.stepNum}>{i + 1}</span>
            <span className={styles.stepLabel}>{STEP_LABEL[s]}</span>
            {i < STEPS.length - 1 && <span className={styles.stepLine} />}
          </div>
        ))}
      </div>

      <div className={styles.content}>
        {step === 'type' && (
          <div>
            <h2 className={styles.stepHeading}>How do you want to send this campaign?</h2>
            <div className={styles.typeGrid}>
              {CAMPAIGN_TYPES.map(t => (
                <button
                  key={t.type}
                  className={`${styles.typeCard} ${campaignType === t.type ? styles.typeCardSelected : ''}`}
                  onClick={() => setCampaignType(t.type)}
                >
                  <span className={styles.typeIcon}>{t.icon}</span>
                  <span className={styles.typeLabel}>{t.label}</span>
                  <span className={styles.typeDesc}>{t.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'form' && (
          <div>
            <h2 className={styles.stepHeading}>Choose a form</h2>
            <div className={styles.field}>
              <label className={styles.label}>Campaign name</label>
              <input className={styles.input} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Q1 Customer NPS" autoFocus />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Form</label>
              {forms?.length === 0 ? (
                <p className={styles.hint}>No forms yet. <button className={styles.link} onClick={() => navigate('/forms')}>Create one first</button></p>
              ) : (
                <div className={styles.formList}>
                  {forms?.map(f => (
                    <button
                      key={f.id}
                      className={`${styles.formItem} ${formId === f.id ? styles.formItemSelected : ''}`}
                      onClick={() => setFormId(f.id)}
                    >
                      <span className={styles.formItemIcon}>◧</span>
                      <div>
                        <div className={styles.formItemName}>{f.title}</div>
                        <div className={styles.formItemMeta}>{f.questions?.length ?? 0} questions · {f.status}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {step === 'audience' && (
          <div>
            <h2 className={styles.stepHeading}>Who should receive this?</h2>
            {campaignType !== null ? (
              <>
                <div className={styles.field}>
                  <label className={styles.label}>Email addresses</label>
                  <textarea
                    className={styles.textarea}
                    value={audienceEmails}
                    onChange={e => setAudienceEmails(e.target.value)}
                    placeholder="One email per line, or comma-separated…"
                    rows={6}
                  />
                  <span className={styles.hint}>{audienceEmails.split(/[\n,]+/).filter(e => e.trim()).length} recipients</span>
                </div>
              </>
            ) : null}
          </div>
        )}

        {step === 'schedule' && (
          <div>
            <h2 className={styles.stepHeading}>When should it go out?</h2>
            {(campaignType === 'nps' || campaignType === 'transactional' || campaignType === 'csat' || campaignType === 'ces' || campaignType === 'survey') && (
              <>
                <div className={styles.field}>
                  <label className={styles.label}>Subject line</label>
                  <input className={styles.input} value={subject} onChange={e => setSubject(e.target.value)} placeholder="We value your feedback" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>From name</label>
                  <input className={styles.input} value={fromName} onChange={e => setFromName(e.target.value)} placeholder="Your company name" />
                </div>
              </>
            )}
            <div className={styles.field}>
              <label className={styles.label}>Send at (leave blank to save as draft)</label>
              <input className={styles.input} type="datetime-local" value={sendAt} onChange={e => setSendAt(e.target.value)} />
            </div>
          </div>
        )}

        {step === 'review' && (
          <div>
            <h2 className={styles.stepHeading}>Review and create</h2>
            <div className={styles.reviewCard}>
              <ReviewRow label="Name" value={name} />
              <ReviewRow label="Type" value={campaignType ?? ''} />
              <ReviewRow label="Form" value={forms?.find(f => f.id === formId)?.title ?? formId} />
              {sendAt && <ReviewRow label="Send at" value={new Date(sendAt).toLocaleString()} />}
              {audienceEmails && (
                <ReviewRow
                  label="Recipients"
                  value={`${audienceEmails.split(/[\n,]+/).filter(e => e.trim()).length} addresses`}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <div className={styles.nav}>
        {stepIndex > 0 && (
          <button className={styles.btnGhost} onClick={handleBack}>Back</button>
        )}
        <button className={styles.btnGhost} onClick={() => navigate('/campaigns')}>Cancel</button>
        {stepIndex < STEPS.length - 1 ? (
          <button className={styles.btnPrimary} onClick={handleNext} disabled={!canAdvance()}>
            Continue
          </button>
        ) : (
          <button className={styles.btnPrimary} onClick={handleCreate} disabled={createCampaign.isPending}>
            {createCampaign.isPending ? 'Creating…' : 'Create campaign'}
          </button>
        )}
      </div>
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.reviewRow}>
      <span className={styles.reviewLabel}>{label}</span>
      <span className={styles.reviewValue}>{value}</span>
    </div>
  )
}
