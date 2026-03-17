import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import styles from './Login.module.css';
export default function Login() {
    const { login, register, confirmCode, syncAfterSignIn, error } = useAuth();
    const navigate = useNavigate();
    const [view, setView] = useState('login');
    const [loading, setLoading] = useState(false);
    const [pendingEmail, setPendingEmail] = useState('');
    const [form, setForm] = useState({ name: '', email: '', password: '', code: '' });
    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login({ username: form.email, password: form.password });
            navigate('/');
        }
        finally {
            setLoading(false);
        }
    };
    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register({
                username: form.email,
                password: form.password,
                options: { userAttributes: { email: form.email, name: form.name } },
            });
            setPendingEmail(form.email);
            setView('confirm');
        }
        finally {
            setLoading(false);
        }
    };
    const handleConfirm = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await confirmCode(pendingEmail, form.code);
            await login({ username: pendingEmail, password: form.password });
            await syncAfterSignIn(form.name);
            navigate('/');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: styles.page, children: _jsxs("div", { className: styles.card, children: [_jsxs("div", { className: styles.logo, children: [_jsx("div", { className: styles.logoMark, children: "S" }), _jsx("span", { className: styles.logoText, children: "SurveyOS" })] }), view === 'login' && (_jsxs(_Fragment, { children: [_jsx("h1", { className: styles.heading, children: "Welcome back" }), _jsx("p", { className: styles.sub, children: "Sign in to your workspace" }), _jsxs("form", { onSubmit: handleLogin, className: styles.form, children: [_jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Email" }), _jsx("input", { className: styles.input, type: "email", required: true, value: form.email, onChange: set('email'), placeholder: "you@company.com" })] }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Password" }), _jsx("input", { className: styles.input, type: "password", required: true, value: form.password, onChange: set('password'), placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" })] }), error && _jsx("p", { className: styles.error, children: error }), _jsx("button", { className: styles.btn, type: "submit", disabled: loading, children: loading ? 'Signing in…' : 'Sign in' })] }), _jsxs("p", { className: styles.switch, children: ["No account? ", _jsx("button", { className: styles.link, onClick: () => setView('register'), children: "Create one" })] })] })), view === 'register' && (_jsxs(_Fragment, { children: [_jsx("h1", { className: styles.heading, children: "Create your account" }), _jsx("p", { className: styles.sub, children: "Get started free \u2014 no credit card required" }), _jsxs("form", { onSubmit: handleRegister, className: styles.form, children: [_jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Full name" }), _jsx("input", { className: styles.input, type: "text", required: true, value: form.name, onChange: set('name'), placeholder: "Alex Carter" })] }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Work email" }), _jsx("input", { className: styles.input, type: "email", required: true, value: form.email, onChange: set('email'), placeholder: "you@company.com" })] }), _jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Password" }), _jsx("input", { className: styles.input, type: "password", required: true, minLength: 8, value: form.password, onChange: set('password'), placeholder: "Min. 8 characters" })] }), error && _jsx("p", { className: styles.error, children: error }), _jsx("button", { className: styles.btn, type: "submit", disabled: loading, children: loading ? 'Creating account…' : 'Create account' })] }), _jsxs("p", { className: styles.switch, children: ["Have an account? ", _jsx("button", { className: styles.link, onClick: () => setView('login'), children: "Sign in" })] })] })), view === 'confirm' && (_jsxs(_Fragment, { children: [_jsx("h1", { className: styles.heading, children: "Check your email" }), _jsxs("p", { className: styles.sub, children: ["We sent a verification code to ", _jsx("strong", { children: pendingEmail })] }), _jsxs("form", { onSubmit: handleConfirm, className: styles.form, children: [_jsxs("div", { className: styles.field, children: [_jsx("label", { className: styles.label, children: "Verification code" }), _jsx("input", { className: styles.input, type: "text", required: true, value: form.code, onChange: set('code'), placeholder: "123456", inputMode: "numeric", autoComplete: "one-time-code" })] }), error && _jsx("p", { className: styles.error, children: error }), _jsx("button", { className: styles.btn, type: "submit", disabled: loading, children: loading ? 'Verifying…' : 'Verify & continue' })] })] }))] }) }));
}
