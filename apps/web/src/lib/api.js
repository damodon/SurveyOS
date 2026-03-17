import axios from 'axios';
import { fetchAuthSession } from 'aws-amplify/auth';
const http = axios.create({ baseURL: '/api' });
// Attach Cognito access token to every request
http.interceptors.request.use(async (config) => {
    try {
        const session = await fetchAuthSession();
        const token = session.tokens?.accessToken?.toString();
        if (token)
            config.headers.Authorization = `Bearer ${token}`;
    }
    catch { /* unauthenticated */ }
    return config;
});
// ── Auth ─────────────────────────────────────────────────────────────────
export const authApi = {
    sync: (body) => http.post('/auth/sync', body).then(r => r.data),
    me: () => http.get('/auth/me').then(r => r.data),
};
// ── Forms ─────────────────────────────────────────────────────────────────
export const formsApi = {
    list: () => http.get('/forms').then(r => r.data),
    get: (id) => http.get(`/forms/${id}`).then(r => r.data),
    create: (body) => http.post('/forms', body).then(r => r.data),
    update: (id, body) => http.patch(`/forms/${id}`, body).then(r => r.data),
    delete: (id) => http.delete(`/forms/${id}`).then(() => undefined),
    publish: (id) => http.post(`/forms/${id}/publish`).then(r => r.data),
    saveQuestions: (id, questions) => http.put(`/forms/${id}/questions`, { questions }).then(r => r.data),
};
// ── Campaigns ─────────────────────────────────────────────────────────────
export const campaignsApi = {
    list: () => http.get('/campaigns').then(r => r.data),
    get: (id) => http.get(`/campaigns/${id}`).then(r => r.data),
    create: (body) => http.post('/campaigns', body).then(r => r.data),
    update: (id, body) => http.patch(`/campaigns/${id}`, body).then(r => r.data),
    delete: (id) => http.delete(`/campaigns/${id}`).then(() => undefined),
    launch: (id) => http.post(`/campaigns/${id}/launch`).then(r => r.data),
    pause: (id) => http.post(`/campaigns/${id}/pause`).then(r => r.data),
};
