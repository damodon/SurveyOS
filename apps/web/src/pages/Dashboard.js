import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useAuth } from '../hooks/useAuth.js';
import { useForms } from '../hooks/useForms.js';
import { useCampaigns } from '../hooks/useCampaigns.js';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';
const USE_CASES = [
    { icon: '⭐', label: 'NPS Survey', desc: 'Measure customer loyalty', path: '/campaigns/new?type=nps' },
    { icon: '📋', label: 'Feedback Form', desc: 'Collect structured feedback', path: '/forms' },
    { icon: '📊', label: 'Market Research', desc: 'Understand your audience', path: '/forms' },
    { icon: '👥', label: 'Employee Survey', desc: 'Gauge team engagement', path: '/forms' },
    { icon: '✦', label: 'New Campaign', desc: 'Send surveys via email or link', path: '/campaigns/new' },
    { icon: '◧', label: 'Build a Form', desc: 'Start from scratch', path: '/forms' },
];
export default function Dashboard() {
    const { user } = useAuth();
    const { data: forms } = useForms();
    const { data: campaigns } = useCampaigns();
    const navigate = useNavigate();
    const activeCampaigns = campaigns?.filter(c => c.status === 'sending').length ?? 0;
    const totalResponses = campaigns?.reduce((n, c) => n + (c.stats?.responded ?? 0), 0) ?? 0;
    return (_jsxs("div", { className: styles.page, children: [_jsxs("div", { className: styles.hero, children: [_jsxs("h1", { className: styles.heroHeading, children: [greeting(), ", ", user?.name?.split(' ')[0] ?? 'there', "."] }), _jsx("p", { className: styles.heroSub, children: "What would you like to do today?" })] }), _jsx("div", { className: styles.useCases, children: USE_CASES.map(uc => (_jsxs("button", { className: styles.useCase, onClick: () => navigate(uc.path), children: [_jsx("span", { className: styles.useCaseIcon, children: uc.icon }), _jsx("span", { className: styles.useCaseLabel, children: uc.label }), _jsx("span", { className: styles.useCaseDesc, children: uc.desc })] }, uc.label))) }), _jsxs("div", { className: styles.stats, children: [_jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.statValue, children: forms?.length ?? 0 }), _jsx("span", { className: styles.statLabel, children: "Forms" })] }), _jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.statValue, children: campaigns?.length ?? 0 }), _jsx("span", { className: styles.statLabel, children: "Campaigns" })] }), _jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.statValue, children: activeCampaigns }), _jsx("span", { className: styles.statLabel, children: "Active" })] }), _jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.statValue, children: totalResponses }), _jsx("span", { className: styles.statLabel, children: "Responses" })] })] }), (forms?.length ?? 0) > 0 && (_jsxs("section", { className: styles.section, children: [_jsx("h2", { className: styles.sectionTitle, children: "Recent Forms" }), _jsx("div", { className: styles.list, children: forms.slice(0, 5).map(f => (_jsxs("button", { className: styles.listItem, onClick: () => navigate(`/forms/${f.id}`), children: [_jsx("span", { className: styles.listIcon, children: "\u25E7" }), _jsxs("div", { className: styles.listInfo, children: [_jsx("span", { className: styles.listName, children: f.title }), _jsxs("span", { className: styles.listMeta, children: [f.questions?.length ?? 0, " questions \u00B7 ", f.status] })] }), _jsx("span", { className: styles.listArrow, children: "\u203A" })] }, f.id))) })] }))] }));
}
function greeting() {
    const h = new Date().getHours();
    if (h < 12)
        return 'Good morning';
    if (h < 17)
        return 'Good afternoon';
    return 'Good evening';
}
