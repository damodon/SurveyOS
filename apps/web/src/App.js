import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth.js';
import Layout from './components/Layout.js';
import Login from './pages/Login.js';
import Dashboard from './pages/Dashboard.js';
import Forms from './pages/Forms.js';
import FormBuilder from './pages/FormBuilder.js';
import Campaigns from './pages/Campaigns.js';
import CampaignNew from './pages/CampaignNew.js';
import Analytics from './pages/Analytics.js';
import Responses from './pages/Responses.js';
import Settings from './pages/Settings.js';
function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading)
        return _jsx("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text3)' }, children: "Loading\u2026" });
    if (!user)
        return _jsx(Navigate, { to: "/login", replace: true });
    return _jsx(_Fragment, { children: children });
}
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsxs(Route, { path: "/", element: _jsx(ProtectedRoute, { children: _jsx(Layout, {}) }), children: [_jsx(Route, { index: true, element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "forms", element: _jsx(Forms, {}) }), _jsx(Route, { path: "forms/:id", element: _jsx(FormBuilder, {}) }), _jsx(Route, { path: "campaigns", element: _jsx(Campaigns, {}) }), _jsx(Route, { path: "campaigns/new", element: _jsx(CampaignNew, {}) }), _jsx(Route, { path: "analytics", element: _jsx(Analytics, {}) }), _jsx(Route, { path: "responses", element: _jsx(Responses, {}) }), _jsx(Route, { path: "settings", element: _jsx(Settings, {}) })] })] }) }));
}
