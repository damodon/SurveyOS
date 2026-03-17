import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCreateCampaign } from '../hooks/useCampaigns.js';
import { useForms } from '../hooks/useForms.js';
import styles from './CampaignNew.module.css';
const CAMPAIGN_TYPES = [
    { type: 'nps', icon: '◈', label: 'NPS', desc: 'Measure customer loyalty with Net Promoter Score' },
    { type: 'csat', icon: '★', label: 'CSAT', desc: 'Customer satisfaction after an interaction' },
    { type: 'ces', icon: '⚡', label: 'CES', desc: 'Customer effort score for support & onboarding' },
    { type: 'transactional', icon: '📬', label: 'Transactional', desc: 'Triggered surveys after purchases or events' },
    { type: 'survey', icon: '◧', label: 'Survey', desc: 'Full-length custom survey campaign' },
];
const STEPS = ['type', 'form', 'audience', 'schedule', 'review'];
const STEP_LABEL = {
    type: 'Campaign type',
    form: 'Choose form',
    audience: 'Audience',
    schedule: 'Schedule',
    review: 'Review',
};
export default function CampaignNew() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const createCampaign = useCreateCampaign();
    const { data: forms } = useForms();
    const [step, setStep] = useState('type');
    const [campaignType, setCampaignType] = useState(searchParams.get('type'));
    const [formId, setFormId] = useState('');
    const [name, setName] = useState('');
    const [audienceEmails, setAudienceEmails] = useState('');
    const [subject, setSubject] = useState('');
    const [fromName, setFromName] = useState('');
    const [sendAt, setSendAt] = useState('');
    const stepIndex = STEPS.indexOf(step);
    const canAdvance = () => {
        if (step === 'type')
            return !!campaignType;
        if (step === 'form')
            return !!formId && !!name.trim();
        return true;
    };
    const handleNext = () => {
        const next = STEPS[stepIndex + 1];
        if (next)
            setStep(next);
    };
    const handleBack = () => {
        const prev = STEPS[stepIndex - 1];
        if (prev)
            setStep(prev);
    };
    const handleCreate = async () => {
        if (!campaignType || !formId)
            return;
        const customEmails = audienceEmails
            .split(/[\n,]+/)
            .map(e => e.trim())
            .filter(Boolean);
        const input = {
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
        };
        await createCampaign.mutateAsync(input);
        navigate('/campaigns');
    };
    return (_jsxs("div", { className: styles.page, children: [_jsx("div", { className: styles.stepper, children: STEPS.map((s, i) => (_jsxs("div", { className: `${styles.stepItem} ${i <= stepIndex ? styles.stepItemActive : ''}`, children: [_jsx("span", { className: styles.stepNum, children: i + 1 }), _jsx("span", { className: styles.stepLabel, children: STEP_LABEL[s] }), i < STEPS.length - 1 && _jsx("span", { className: styles.stepLine })] }, s))) }), _jsxs("div", { className: styles.content, children: [step === 'type' && (_jsxs("div", { children: [_jsx("h2", { className: styles.stepHeading, children: "How do you want to send this campaign?" }), _jsx("div", { className: styles.typeGrid, children: CAMPAIGN_TYPES.map(t => (_jsxs("button", { className: `${styles.typeCard} ${campaignType === t.type ? styles.typeCardSelected : ''}`, onClick: () => setCampaignType(t.type), children: [_jsx("span", { className: styles.typeIcon, children: t.icon }), _jsx("span", { className: styles.typeLabel, children: t.label }), _jsx("span", { className: styles.typeDesc, children: t.desc })] }, t.type))) })] })), step === 'form' && (_jsxs("div", { children: [_jsx("h2", { className: styles.stepHeading, children: "Choose a form" }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Campaign name" }), _jsx("input", { className: styles.input, value: name, onChange: e => setName(e.target.value), placeholder: "e.g. Q1 Customer NPS", autoFocus: true })] }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Form" }), forms?.length === 0 ? (_jsxs("p", { className: styles.hint, children: ["No forms yet. ", _jsx("button", { className: styles.link, onClick: () => navigate('/forms'), children: "Create one first" })] })) : (_jsx("div", { className: styles.formList, children: forms?.map(f => (_jsxs("button", { className: `${styles.formItem} ${formId === f.id ? styles.formItemSelected : ''}`, onClick: () => setFormId(f.id), children: [_jsx("span", { className: styles.formItemIcon, children: "\u25E7" }), _jsxs("div", { children: [_jsx("div", { className: styles.formItemName, children: f.title }), _jsxs("div", { className: styles.formItemMeta, children: [f.questions?.length ?? 0, " questions \u00B7 ", f.status] })] })] }, f.id))) }))] })] })), step === 'audience' && (_jsxs("div", { children: [_jsx("h2", { className: styles.stepHeading, children: "Who should receive this?" }), campaignType !== null ? (_jsx(_Fragment, { children: _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Email addresses" }), _jsx("textarea", { className: styles.textarea, value: audienceEmails, onChange: e => setAudienceEmails(e.target.value), placeholder: "One email per line, or comma-separated\u2026", rows: 6 }), _jsxs("span", { className: styles.hint, children: [audienceEmails.split(/[\n,]+/).filter(e => e.trim()).length, " recipients"] })] }) })) : null] })), step === 'schedule' && (_jsxs("div", { children: [_jsx("h2", { className: styles.stepHeading, children: "When should it go out?" }), (campaignType === 'nps' || campaignType === 'transactional' || campaignType === 'csat' || campaignType === 'ces' || campaignType === 'survey') && (_jsxs(_Fragment, { children: [_jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Subject line" }), _jsx("input", { className: styles.input, value: subject, onChange: e => setSubject(e.target.value), placeholder: "We value your feedback" })] }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "From name" }), _jsx("input", { className: styles.input, value: fromName, onChange: e => setFromName(e.target.value), placeholder: "Your company name" })] })] })), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Send at (leave blank to save as draft)" }), _jsx("input", { className: styles.input, type: "datetime-local", value: sendAt, onChange: e => setSendAt(e.target.value) })] })] })), step === 'review' && (_jsxs("div", { children: [_jsx("h2", { className: styles.stepHeading, children: "Review and create" }), _jsxs("div", { className: styles.reviewCard, children: [_jsx(ReviewRow, { label: "Name", value: name }), _jsx(ReviewRow, { label: "Type", value: campaignType ?? '' }), _jsx(ReviewRow, { label: "Form", value: forms?.find(f => f.id === formId)?.title ?? formId }), sendAt && _jsx(ReviewRow, { label: "Send at", value: new Date(sendAt).toLocaleString() }), audienceEmails && (_jsx(ReviewRow, { label: "Recipients", value: `${audienceEmails.split(/[\n,]+/).filter(e => e.trim()).length} addresses` }))] })] }))] }), _jsxs("div", { className: styles.nav, children: [stepIndex > 0 && (_jsx("button", { className: styles.btnGhost, onClick: handleBack, children: "Back" })), _jsx("button", { className: styles.btnGhost, onClick: () => navigate('/campaigns'), children: "Cancel" }), stepIndex < STEPS.length - 1 ? (_jsx("button", { className: styles.btnPrimary, onClick: handleNext, disabled: !canAdvance(), children: "Continue" })) : (_jsx("button", { className: styles.btnPrimary, onClick: handleCreate, disabled: createCampaign.isPending, children: createCampaign.isPending ? 'Creating…' : 'Create campaign' }))] })] }));
}
function ReviewRow({ label, value }) {
    return (_jsxs("div", { className: styles.reviewRow, children: [_jsx("span", { className: styles.reviewLabel, children: label }), _jsx("span", { className: styles.reviewValue, children: value })] }));
}
