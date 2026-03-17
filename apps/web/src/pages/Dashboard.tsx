import { useAuth } from '../hooks/useAuth.js'
import { useForms } from '../hooks/useForms.js'
import { useCampaigns } from '../hooks/useCampaigns.js'
import { useNavigate } from 'react-router-dom'
import styles from './Dashboard.module.css'

const USE_CASES = [
  { icon: '⭐', label: 'NPS Survey',       desc: 'Measure customer loyalty',         path: '/campaigns/new?type=nps' },
  { icon: '📋', label: 'Feedback Form',    desc: 'Collect structured feedback',      path: '/forms' },
  { icon: '📊', label: 'Market Research',  desc: 'Understand your audience',         path: '/forms' },
  { icon: '👥', label: 'Employee Survey',  desc: 'Gauge team engagement',            path: '/forms' },
  { icon: '✦',  label: 'New Campaign',     desc: 'Send surveys via email or link',   path: '/campaigns/new' },
  { icon: '◧',  label: 'Build a Form',     desc: 'Start from scratch',              path: '/forms' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const { data: forms } = useForms()
  const { data: campaigns } = useCampaigns()
  const navigate = useNavigate()

  const activeCampaigns = campaigns?.filter(c => c.status === 'sending').length ?? 0
  const totalResponses = campaigns?.reduce((n, c) => n + (c.stats?.responded ?? 0), 0) ?? 0

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroHeading}>
          {greeting()}, {user?.name?.split(' ')[0] ?? 'there'}.
        </h1>
        <p className={styles.heroSub}>What would you like to do today?</p>
      </div>

      <div className={styles.useCases}>
        {USE_CASES.map(uc => (
          <button key={uc.label} className={styles.useCase} onClick={() => navigate(uc.path)}>
            <span className={styles.useCaseIcon}>{uc.icon}</span>
            <span className={styles.useCaseLabel}>{uc.label}</span>
            <span className={styles.useCaseDesc}>{uc.desc}</span>
          </button>
        ))}
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{forms?.length ?? 0}</span>
          <span className={styles.statLabel}>Forms</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{campaigns?.length ?? 0}</span>
          <span className={styles.statLabel}>Campaigns</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{activeCampaigns}</span>
          <span className={styles.statLabel}>Active</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{totalResponses}</span>
          <span className={styles.statLabel}>Responses</span>
        </div>
      </div>

      {(forms?.length ?? 0) > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Forms</h2>
          <div className={styles.list}>
            {forms!.slice(0, 5).map(f => (
              <button key={f.id} className={styles.listItem} onClick={() => navigate(`/forms/${f.id}`)}>
                <span className={styles.listIcon}>◧</span>
                <div className={styles.listInfo}>
                  <span className={styles.listName}>{f.title}</span>
                  <span className={styles.listMeta}>{f.questions?.length ?? 0} questions · {f.status}</span>
                </div>
                <span className={styles.listArrow}>›</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
