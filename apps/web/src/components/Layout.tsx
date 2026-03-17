import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import styles from './Layout.module.css'

const NAV = [
  { section: 'Overview' },
  { to: '/',           label: 'Dashboard',        icon: '⬡' },
  { section: 'Campaigns' },
  { to: '/campaigns',  label: 'All Campaigns',     icon: '📬' },
  { to: '/campaigns/new', label: 'New Campaign',   icon: '✦' },
  { section: 'Forms' },
  { to: '/forms',      label: 'All Forms',         icon: '◧' },
  { section: 'Analytics' },
  { to: '/analytics',  label: 'Analytics',         icon: '◈' },
  { to: '/responses',  label: 'Responses',         icon: '◫' },
  { section: 'Settings' },
  { to: '/settings',   label: 'Settings',          icon: '⚙' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [navOpen, setNavOpen] = useState(true)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className={styles.app}>
      {/* Sidebar */}
      <nav className={`${styles.nav} ${navOpen ? '' : styles.navHidden}`}>
        <div className={styles.navLogo}>
          <div className={styles.navLogoMark}>S</div>
          <span className={styles.navLogoText}>SurveyOS</span>
        </div>

        <div className={styles.navItems}>
          {NAV.map((item, i) => {
            if ('section' in item) {
              return <div key={i} className={styles.navSection}>{item.section}</div>
            }
            return (
              <NavLink
                key={item.to}
                to={item.to!}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                }
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.label}
              </NavLink>
            )
          })}
        </div>

        <div className={styles.navBottom}>
          <div className={styles.navUser}>
            <div className={styles.navAvatar}>
              {user?.name?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <div className={styles.navUserInfo}>
              <div className={styles.navUserName}>{user?.name ?? 'User'}</div>
              <div className={styles.navUserRole}>{user?.role ?? 'admin'}</div>
            </div>
            <button className={styles.logoutBtn} onClick={handleLogout} title="Sign out">
              ⎋
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            className={styles.topbarToggle}
            onClick={() => setNavOpen(v => !v)}
            title="Toggle sidebar"
          >
            ☰
          </button>
          <div className={styles.topbarRight}>
            <span className={styles.workspaceName}>
              {user?.workspaceId ? '●' : ''} {/* workspace name would go here */}
            </span>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
