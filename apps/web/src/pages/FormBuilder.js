import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useUpdateForm, useSaveQuestions, usePublishForm } from '../hooks/useForms.js';
import styles from './FormBuilder.module.css';
const QUESTION_TYPES = [
    { type: 'short-text', icon: '▭', label: 'Short text' },
    { type: 'long-text', icon: '▬', label: 'Long text' },
    { type: 'email', icon: '@', label: 'Email' },
    { type: 'number', icon: '#', label: 'Number' },
    { type: 'phone', icon: '☎', label: 'Phone' },
    { type: 'name', icon: '◻', label: 'Name' },
    { type: 'address', icon: '⌂', label: 'Address' },
    { type: 'date', icon: '📅', label: 'Date' },
    { type: 'time', icon: '◷', label: 'Time' },
    { type: 'single-choice', icon: '◎', label: 'Single choice' },
    { type: 'multi-choice', icon: '☑', label: 'Multi choice' },
    { type: 'dropdown', icon: '▾', label: 'Dropdown' },
    { type: 'ranking', icon: '⇅', label: 'Ranking' },
    { type: 'image-choice', icon: '⊡', label: 'Image choice' },
    { type: 'nps', icon: '◈', label: 'NPS' },
    { type: 'star-rating', icon: '★', label: 'Star rating' },
    { type: 'numeric-rating', icon: '◫', label: 'Numeric rating' },
    { type: 'slider', icon: '◁▶', label: 'Slider' },
    { type: 'matrix', icon: '⊞', label: 'Matrix' },
    { type: 'likert', icon: '≡', label: 'Likert' },
    { type: 'file-upload', icon: '⬆', label: 'File upload' },
    { type: 'signature', icon: '✑', label: 'Signature' },
    { type: 'statement', icon: '❝', label: 'Statement' },
    { type: 'section-break', icon: '—', label: 'Section break' },
    { type: 'page-break', icon: '⋯', label: 'Page break' },
];
export default function FormBuilder() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: form, isLoading } = useForm(id);
    const updateForm = useUpdateForm(id);
    const saveQuestions = useSaveQuestions(id);
    const publishForm = usePublishForm();
    const [mode, setMode] = useState('build');
    const [selectedIdx, setSelectedIdx] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [synced, setSynced] = useState(false);
    const [showTypes, setShowTypes] = useState(false);
    const [saving, setSaving] = useState(false);
    const [titleEdit, setTitleEdit] = useState(false);
    if (form && !synced) {
        setQuestions(form.questions ?? []);
        setSynced(true);
    }
    const addQuestion = useCallback((type) => {
        const q = {
            id: crypto.randomUUID(),
            type,
            question: '',
            required: false,
            hidden: false,
            position: questions.length,
        };
        setQuestions(qs => [...qs, q]);
        setSelectedIdx(questions.length);
        setShowTypes(false);
    }, [questions.length]);
    const updateQuestion = useCallback((idx, patch) => {
        setQuestions(qs => qs.map((q, i) => i === idx ? { ...q, ...patch } : q));
    }, []);
    const deleteQuestion = useCallback((idx) => {
        setQuestions(qs => qs.filter((_, i) => i !== idx));
        setSelectedIdx(null);
    }, []);
    const moveQuestion = useCallback((from, to) => {
        setQuestions(qs => {
            const arr = [...qs];
            const [item] = arr.splice(from, 1);
            arr.splice(to, 0, item);
            return arr.map((q, i) => ({ ...q, position: i }));
        });
    }, []);
    const handleSave = async () => {
        setSaving(true);
        try {
            await saveQuestions.mutateAsync(questions.map((q, i) => ({ ...q, position: i })));
        }
        finally {
            setSaving(false);
        }
    };
    const handlePublish = async () => {
        await handleSave();
        await publishForm.mutateAsync(id);
    };
    const selectedQ = selectedIdx !== null ? questions[selectedIdx] : null;
    if (isLoading)
        return _jsx("div", { className: styles.loading, children: "Loading\u2026" });
    if (!form)
        return _jsx("div", { className: styles.loading, children: "Form not found" });
    return (_jsxs("div", { className: styles.builder, children: [_jsxs("div", { className: styles.topbar, children: [_jsx("button", { className: styles.backBtn, onClick: () => navigate('/forms'), children: "\u2039 Forms" }), titleEdit ? (_jsx("input", { className: styles.titleInput, value: form.title, onChange: e => updateForm.mutate({ title: e.target.value }), onBlur: () => setTitleEdit(false), autoFocus: true })) : (_jsx("button", { className: styles.titleBtn, onClick: () => setTitleEdit(true), children: form.title })), _jsx("div", { className: styles.modes, children: ['build', 'preview', 'logic'].map(m => (_jsx("button", { className: `${styles.modeBtn} ${mode === m ? styles.modeBtnActive : ''}`, onClick: () => setMode(m), children: m.charAt(0).toUpperCase() + m.slice(1) }, m))) }), _jsxs("div", { className: styles.topActions, children: [_jsx("button", { className: styles.saveBtn, onClick: handleSave, disabled: saving, children: saving ? 'Saving…' : 'Save' }), _jsx("button", { className: styles.publishBtn, onClick: handlePublish, disabled: publishForm.isPending, children: form.status === 'live' ? 'Update' : 'Publish' })] })] }), mode === 'build' && (_jsxs("div", { className: styles.canvas, children: [_jsxs("div", { className: styles.questionList, children: [questions.length === 0 && (_jsx("div", { className: styles.emptyList, children: _jsx("p", { children: "Add your first question" }) })), questions.map((q, i) => (_jsx(QuestionRow, { q: q, index: i, selected: selectedIdx === i, onSelect: () => setSelectedIdx(i), onMove: moveQuestion }, q.id))), _jsx("button", { className: styles.addBtn, onClick: () => setShowTypes(v => !v), children: "+ Add question" }), showTypes && (_jsx("div", { className: styles.typeGrid, children: QUESTION_TYPES.map(t => (_jsxs("button", { className: styles.typeItem, onClick: () => addQuestion(t.type), children: [_jsx("span", { className: styles.typeIcon, children: t.icon }), _jsx("span", { children: t.label })] }, t.type))) }))] }), _jsx("div", { className: styles.rightPanel, children: selectedQ ? (_jsx(QuestionEditor, { q: selectedQ, onChange: patch => updateQuestion(selectedIdx, patch), onDelete: () => deleteQuestion(selectedIdx) })) : (_jsx("div", { className: styles.noneSelected, children: _jsx("p", { children: "Select a question to edit" }) })) })] })), mode === 'preview' && (_jsx("div", { className: styles.preview, children: _jsxs("div", { className: styles.previewCard, children: [_jsx("h2", { className: styles.previewTitle, children: form.title }), form.description && _jsx("p", { className: styles.previewDesc, children: form.description }), questions.map((q, i) => (_jsxs("div", { className: styles.previewQuestion, children: [_jsxs("label", { className: styles.previewLabel, children: [i + 1, ". ", q.question || _jsx("em", { children: "Untitled question" }), q.required && _jsx("span", { className: styles.required, children: " *" })] }), q.hint && _jsx("p", { className: styles.previewHint, children: q.hint }), _jsx(PreviewInput, { q: q })] }, q.id)))] }) })), mode === 'logic' && (_jsxs("div", { className: styles.logicEmpty, children: [_jsx("span", { className: styles.logicIcon, children: "\u2937" }), _jsx("p", { className: styles.logicTitle, children: "Conditional logic" }), _jsx("p", { className: styles.logicSub, children: "Select a question in Build mode, then configure jump logic here." })] }))] }));
}
function QuestionRow({ q, index, selected, onSelect, onMove, }) {
    const typeInfo = QUESTION_TYPES.find(t => t.type === q.type);
    return (_jsxs("div", { className: `${styles.qRow} ${selected ? styles.qRowSelected : ''}`, onClick: onSelect, draggable: true, onDragStart: e => e.dataTransfer.setData('text/plain', String(index)), onDragOver: e => e.preventDefault(), onDrop: e => {
            const from = parseInt(e.dataTransfer.getData('text/plain'));
            if (from !== index)
                onMove(from, index);
        }, children: [_jsx("span", { className: styles.qHandle, children: "\u22EE\u22EE" }), _jsx("span", { className: styles.qTypeIcon, children: typeInfo?.icon ?? '?' }), _jsx("span", { className: styles.qTitle, children: q.question || _jsx("em", { className: styles.qTitleEmpty, children: "Untitled" }) }), q.required && _jsx("span", { className: styles.qRequired, children: "*" })] }));
}
function QuestionEditor({ q, onChange, onDelete, }) {
    const typeInfo = QUESTION_TYPES.find(t => t.type === q.type);
    return (_jsxs("div", { className: styles.editor, children: [_jsxs("div", { className: styles.editorHeader, children: [_jsxs("span", { className: styles.editorType, children: [typeInfo?.icon, " ", typeInfo?.label] }), _jsx("button", { className: styles.deleteBtn, onClick: onDelete, title: "Delete question", children: "\u2715" })] }), _jsxs("div", { className: styles.editorField, children: [_jsx("label", { className: styles.editorLabel, children: "Question text" }), _jsx("input", { className: styles.editorInput, value: q.question ?? '', onChange: e => onChange({ question: e.target.value }), placeholder: "Ask a question\u2026" })] }), _jsxs("div", { className: styles.editorField, children: [_jsx("label", { className: styles.editorLabel, children: "Hint / helper text" }), _jsx("input", { className: styles.editorInput, value: q.hint ?? '', onChange: e => onChange({ hint: e.target.value }), placeholder: "Optional hint\u2026" })] }), (q.type === 'single-choice' || q.type === 'multi-choice' || q.type === 'dropdown' || q.type === 'ranking' || q.type === 'image-choice') && (_jsx(ChoicesEditor, { choices: q.opts ?? [], onChange: opts => onChange({ opts }) })), (q.type === 'matrix' || q.type === 'likert') && (_jsxs(_Fragment, { children: [_jsx(ChoicesEditor, { label: "Rows", choices: q.rows ?? [], onChange: rows => onChange({ rows }) }), _jsx(ChoicesEditor, { label: "Columns", choices: q.cols ?? [], onChange: cols => onChange({ cols }) })] })), (q.type === 'star-rating' || q.type === 'numeric-rating' || q.type === 'slider') && (_jsxs("div", { className: styles.editorField, children: [_jsx("label", { className: styles.editorLabel, children: "Max value" }), _jsx("input", { className: styles.editorInput, type: "number", min: 2, max: 10, value: q.max ?? 5, onChange: e => onChange({ max: Number(e.target.value) }) })] })), _jsxs("label", { className: styles.toggle, children: [_jsx("input", { type: "checkbox", checked: q.required, onChange: e => onChange({ required: e.target.checked }) }), "Required"] })] }));
}
function ChoicesEditor({ choices, onChange, label = 'Choices' }) {
    return (_jsxs("div", { className: styles.editorField, children: [_jsx("label", { className: styles.editorLabel, children: label }), choices.map((c, i) => (_jsxs("div", { className: styles.choiceRow, children: [_jsx("input", { className: styles.editorInput, value: c, onChange: e => {
                            const updated = [...choices];
                            updated[i] = e.target.value;
                            onChange(updated);
                        }, placeholder: `Option ${i + 1}` }), _jsx("button", { className: styles.removeChoice, onClick: () => onChange(choices.filter((_, j) => j !== i)), children: "\u2715" })] }, i))), _jsx("button", { className: styles.addChoice, onClick: () => onChange([...choices, '']), children: "+ Add option" })] }));
}
function PreviewInput({ q }) {
    if (q.type === 'long-text')
        return _jsx("textarea", { className: styles.previewInput, placeholder: q.hint ?? '', rows: 3 });
    if (q.type === 'single-choice' || q.type === 'multi-choice') {
        const opts = q.opts ?? ['Option A', 'Option B', 'Option C'];
        const inputType = q.type === 'multi-choice' ? 'checkbox' : 'radio';
        return (_jsx("div", { className: styles.previewChoices, children: opts.map((c, i) => (_jsxs("label", { className: styles.previewChoice, children: [_jsx("input", { type: inputType, name: q.id }), " ", c] }, i))) }));
    }
    if (q.type === 'nps' || q.type === 'numeric-rating') {
        const max = q.max ?? (q.type === 'nps' ? 10 : 5);
        const start = q.type === 'nps' ? 0 : 1;
        return (_jsx("div", { className: styles.previewScale, children: Array.from({ length: max - start + 1 }, (_, i) => (_jsx("button", { className: styles.previewScaleBtn, children: start + i }, i))) }));
    }
    if (q.type === 'star-rating') {
        const max = q.max ?? 5;
        return (_jsx("div", { className: styles.previewScale, children: Array.from({ length: max }, (_, i) => (_jsx("button", { className: styles.previewScaleBtn, children: "\u2605" }, i))) }));
    }
    if (q.type === 'dropdown') {
        return (_jsxs("select", { className: styles.previewInput, children: [_jsx("option", { value: "", children: "Choose an option\u2026" }), (q.opts ?? []).map((c, i) => _jsx("option", { children: c }, i))] }));
    }
    if (q.type === 'slider') {
        return _jsx("input", { type: "range", min: q.min ?? 0, max: q.max ?? 100, step: q.step ?? 1, style: { width: '100%', accentColor: 'var(--accent)' } });
    }
    if (q.type === 'statement' || q.type === 'section-break' || q.type === 'page-break') {
        return _jsx("p", { className: styles.previewStatement, children: q.text ?? q.desc ?? '' });
    }
    return _jsx("input", { className: styles.previewInput, type: "text", placeholder: q.hint ?? 'Your answer…' });
}
