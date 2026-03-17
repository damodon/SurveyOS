import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCampaigns, useDeleteCampaign, useLaunchCampaign } from '../hooks/useCampaigns.js';
import styles from './Campaigns.module.css';
const STATUS_COLOR = {
    draft: 'var(--text3)',
    scheduled: 'var(--warn)',
    sending: 'var(--accent3)',
    paused: 'var(--warn)',
    completed: 'var(--text2)',
};
const TYPE_ICON = {
    nps: '◈',
    transactional: '📬',
    csat: '★',
    ces: '⚡',
    survey: '◧',
};
export default function Campaigns() {
    const navigate = useNavigate();
    const { data: campaigns, isLoading } = useCampaigns();
    const deleteCampaign = useDeleteCampaign();
    const launchCampaign = useLaunchCampaign();
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [filter, setFilter] = useState('all');
    const statuses = ['all', 'draft', 'sending', 'scheduled', 'paused', 'completed'];
    const filtered = campaigns?.filter(c => filter === 'all' || c.status === filter) ?? [];
    return (_jsxs("div", { className: styles.page, children: [_jsxs("div", { className: styles.header, children: [_jsxs("div", { children: [_jsx("h1", { className: styles.heading, children: "Campaigns" }), _jsx("p", { className: styles.sub, children: "Send surveys to your audience" })] }), _jsx("button", { className: styles.btnPrimary, onClick: () => navigate('/campaigns/new'), children: "+ New Campaign" })] }), _jsx("div", { className: styles.filters, children: statuses.map(s => (_jsx("button", { className: `${styles.filterBtn} ${filter === s ? styles.filterBtnActive : ''}`, onClick: () => setFilter(s), children: s.charAt(0).toUpperCase() + s.slice(1) }, s))) }), isLoading ? (_jsx("div", { className: styles.empty, children: "Loading\u2026" })) : filtered.length === 0 ? (_jsxs("div", { className: styles.emptyState, children: [_jsx("span", { className: styles.emptyIcon, children: "\uD83D\uDCEC" }), _jsx("p", { className: styles.emptyTitle, children: filter === 'all' ? 'No campaigns yet' : `No ${filter} campaigns` }), _jsx("p", { className: styles.emptySub, children: "Create a campaign to start collecting responses" }), _jsx("button", { className: styles.btnPrimary, onClick: () => navigate('/campaigns/new'), children: "Create your first campaign" })] })) : (_jsx("div", { className: styles.list, children: filtered.map(c => (_jsx(CampaignRow, { campaign: c, onLaunch: () => launchCampaign.mutate(c.id), onDelete: () => setConfirmDelete(c.id) }, c.id))) })), confirmDelete && (_jsx("div", { className: styles.overlay, children: _jsxs("div", { className: styles.dialog, children: [_jsx("h3", { className: styles.dialogTitle, children: "Delete campaign?" }), _jsx("p", { className: styles.dialogSub, children: "This action cannot be undone." }), _jsxs("div", { className: styles.dialogActions, children: [_jsx("button", { className: styles.btnDanger, onClick: () => { deleteCampaign.mutate(confirmDelete); setConfirmDelete(null); }, children: "Delete" }), _jsx("button", { className: styles.btnGhost, onClick: () => setConfirmDelete(null), children: "Cancel" })] })] }) }))] }));
}
function CampaignRow({ campaign: c, onLaunch, onDelete }) {
    return (_jsxs("div", { className: styles.row, children: [_jsx("span", { className: styles.rowIcon, children: TYPE_ICON[c.type] ?? '📬' }), _jsxs("div", { className: styles.rowInfo, children: [_jsx("span", { className: styles.rowName, children: c.name }), _jsxs("span", { className: styles.rowMeta, children: [_jsxs("span", { style: { color: STATUS_COLOR[c.status] ?? 'var(--text3)' }, children: ["\u25CF ", c.status] }), c.stats && (_jsxs(_Fragment, { children: [_jsx("span", { children: "\u00B7" }), _jsxs("span", { children: [c.stats.responded ?? 0, " responses"] }), c.stats.npsScore != null && _jsxs("span", { children: ["\u00B7 NPS ", c.stats.npsScore.toFixed(0)] })] }))] })] }), _jsxs("div", { className: styles.rowActions, children: [(c.status === 'draft' || c.status === 'paused') && (_jsx("button", { className: styles.btnPrimary, onClick: onLaunch, children: "Launch" })), _jsx("button", { className: styles.btnGhost, onClick: onDelete, children: "Delete" })] })] }));
}
