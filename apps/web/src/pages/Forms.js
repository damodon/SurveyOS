import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForms, useCreateForm, useDeleteForm } from '../hooks/useForms.js';
import styles from './Forms.module.css';
export default function Forms() {
    const navigate = useNavigate();
    const { data: forms, isLoading } = useForms();
    const createForm = useCreateForm();
    const deleteForm = useDeleteForm();
    const [creating, setCreating] = useState(false);
    const [title, setTitle] = useState('');
    const [confirmDelete, setConfirmDelete] = useState(null);
    const handleCreate = async (e) => {
        e.preventDefault();
        if (!title.trim())
            return;
        const form = await createForm.mutateAsync({ title: title.trim(), description: '' });
        navigate(`/forms/${form.id}`);
    };
    const handleDelete = async (id) => {
        await deleteForm.mutateAsync(id);
        setConfirmDelete(null);
    };
    return (_jsxs("div", { className: styles.page, children: [_jsxs("div", { className: styles.header, children: [_jsxs("div", { children: [_jsx("h1", { className: styles.heading, children: "Forms" }), _jsx("p", { className: styles.sub, children: "Build and manage your survey forms" })] }), _jsx("button", { className: styles.btnPrimary, onClick: () => setCreating(true), children: "+ New Form" })] }), creating && (_jsx("div", { className: styles.createCard, children: _jsxs("form", { onSubmit: handleCreate, className: styles.createForm, children: [_jsx("input", { className: styles.input, placeholder: "Form title\u2026", value: title, onChange: e => setTitle(e.target.value), autoFocus: true }), _jsx("button", { className: styles.btnPrimary, type: "submit", disabled: createForm.isPending, children: createForm.isPending ? 'Creating…' : 'Create' }), _jsx("button", { type: "button", className: styles.btnGhost, onClick: () => { setCreating(false); setTitle(''); }, children: "Cancel" })] }) })), isLoading ? (_jsx("div", { className: styles.empty, children: "Loading\u2026" })) : forms?.length === 0 ? (_jsxs("div", { className: styles.emptyState, children: [_jsx("span", { className: styles.emptyIcon, children: "\u25E7" }), _jsx("p", { className: styles.emptyTitle, children: "No forms yet" }), _jsx("p", { className: styles.emptySub, children: "Create your first form to get started" })] })) : (_jsx("div", { className: styles.grid, children: forms?.map(form => (_jsx(FormCard, { form: form, onEdit: () => navigate(`/forms/${form.id}`), onDelete: () => setConfirmDelete(form.id) }, form.id))) })), confirmDelete && (_jsx("div", { className: styles.overlay, children: _jsxs("div", { className: styles.dialog, children: [_jsx("h3", { className: styles.dialogTitle, children: "Delete form?" }), _jsx("p", { className: styles.dialogSub, children: "This action cannot be undone." }), _jsxs("div", { className: styles.dialogActions, children: [_jsx("button", { className: styles.btnDanger, onClick: () => handleDelete(confirmDelete), children: "Delete" }), _jsx("button", { className: styles.btnGhost, onClick: () => setConfirmDelete(null), children: "Cancel" })] })] }) }))] }));
}
function FormCard({ form, onEdit, onDelete }) {
    const statusColor = {
        draft: 'var(--text3)',
        live: 'var(--accent3)',
        closed: 'var(--text3)',
    };
    return (_jsxs("div", { className: styles.card, children: [_jsxs("div", { className: styles.cardHeader, children: [_jsx("span", { className: styles.cardIcon, children: "\u25E7" }), _jsxs("span", { className: styles.cardStatus, style: { color: statusColor[form.status] ?? 'var(--text3)' }, children: ["\u25CF ", form.status] })] }), _jsx("h3", { className: styles.cardTitle, children: form.title }), form.description && _jsx("p", { className: styles.cardDesc, children: form.description }), _jsxs("div", { className: styles.cardMeta, children: [_jsxs("span", { children: [form.questions?.length ?? 0, " questions"] }), _jsx("span", { children: new Date(form.updatedAt).toLocaleDateString() })] }), _jsxs("div", { className: styles.cardActions, children: [_jsx("button", { className: styles.btnPrimary, onClick: onEdit, children: "Edit" }), _jsx("button", { className: styles.btnGhost, onClick: onDelete, children: "Delete" })] })] }));
}
