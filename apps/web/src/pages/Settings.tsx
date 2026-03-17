import { useAuth } from '../hooks/useAuth.js'
import styles from './Settings.module.css'

export default function Settings() {
  const { user } = useAuth()

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Settings</h1>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Account</h2>
        <div className={styles.card}>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Name</span>
            <span className={styles.rowValue}>{user?.name}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Email</span>
            <span className={styles.rowValue}>{user?.email}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Role</span>
            <span className={styles.rowValue}>{user?.role}</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Workspace</h2>
        <div className={styles.card}>
          <div className={styles.row}>
            <span className={styles.rowLabel}>Plan</span>
            <span className={styles.rowValue}>Free</span>
          </div>
        </div>
      </section>
    </div>
  )
}
