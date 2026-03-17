import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import styles from './Layout.module.css';
const NAV = [
    { section: 'Overview' },
    { to: '/', label: 'Dashboard', icon: '⬡' },
    { section: 'Campaigns' },
    { to: '/campaigns', label: 'All Campaigns', icon: '📬' },
    { to: '/campaigns/new', label: 'New Campaign', icon: '✦' },
    { section: 'Forms' },
    { to: '/forms', label: 'All Forms', icon: '◧' },
    { section: 'Analytics' },
    { to: '/analytics', label: 'Analytics', icon: '◈' },
    { to: '/responses', label: 'Responses', icon: '◫' },
    { section: 'Settings' },
    { to: '/settings', label: 'Settings', icon: '⚙' },
];
export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [navOpen, setNavOpen] = useState(true);
    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };
    return (_jsxs("div", { className: styles.app, children: [_jsxs("nav", { className: `${styles.nav} ${navOpen ? '' : styles.navHidden}`, children: [_jsxs("div", { className: styles.navLogo, children: [_jsx("div", { className: styles.navLogoMark, children: "S" }), _jsx("span", { className: styles.navLogoText, children: "SurveyOS" })] }), _jsx("div", { className: styles.navItems, children: NAV.map((item, i) => {
                            if ('section' in item) {
                                return _jsx("div", { className: styles.navSection, children: item.section }, i);
                            }
                            return (_jsxs(NavLink, { to: item.to, end: item.to === '/', className: ({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`, children: [_jsx("span", { className: styles.navIcon, children: item.icon }), item.label] }, item.to));
                        }) }), _jsx("div", { className: styles.navBottom, children: _jsxs("div", { className: styles.navUser, children: [_jsx("div", { className: styles.navAvatar, children: user?.name?.charAt(0).toUpperCase() ?? 'U' }), _jsxs("div", { className: styles.navUserInfo, children: [_jsx("div", { className: styles.navUserName, children: user?.name ?? 'User' }), _jsx("div", { className: styles.navUserRole, children: user?.role ?? 'admin' })] }), _jsx("button", { className: styles.logoutBtn, onClick: handleLogout, title: "Sign out", children: "\u238B" })] }) })] }), _jsxs("div", { className: styles.main, children: [_jsxs("header", { className: styles.topbar, children: [_jsx("button", { className: styles.topbarToggle, onClick: () => setNavOpen(v => !v), title: "Toggle sidebar", children: "\u2630" }), _jsx("div", { className: styles.topbarRight, children: _jsxs("span", { className: styles.workspaceName, children: [user?.workspaceId ? '●' : '', " "] }) })] }), _jsx("main", { className: styles.content, children: _jsx(Outlet, {}) })] })] }));
}
