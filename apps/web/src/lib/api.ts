import axios from 'axios'
import { fetchAuthSession } from 'aws-amplify/auth'
import type { Form, Question, Campaign, CreateFormInput, UpdateFormInput, CreateCampaignInput, UpdateCampaignInput } from '@surveyos/shared'

const http = axios.create({ baseURL: '/api' })

// Attach Cognito access token to every request
http.interceptors.request.use(async config => {
  try {
    const session = await fetchAuthSession()
    const token = session.tokens?.accessToken?.toString()
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch { /* unauthenticated */ }
  return config
})

// ── Auth ─────────────────────────────────────────────────────────────────
export const authApi = {
  sync:  (body: { cognitoId: string; email: string; name: string }) =>
    http.post('/auth/sync', body).then(r => r.data),
  me: () => http.get('/auth/me').then(r => r.data),
}

// ── Forms ─────────────────────────────────────────────────────────────────
export const formsApi = {
  list:     ():                      Promise<Form[]>     => http.get('/forms').then(r => r.data),
  get:      (id: string):            Promise<Form>       => http.get(`/forms/${id}`).then(r => r.data),
  create:   (body: CreateFormInput): Promise<Form>       => http.post('/forms', body).then(r => r.data),
  update:   (id: string, body: UpdateFormInput): Promise<Form> => http.patch(`/forms/${id}`, body).then(r => r.data),
  delete:   (id: string):            Promise<void>       => http.delete(`/forms/${id}`).then(() => undefined),
  publish:  (id: string):            Promise<Form>       => http.post(`/forms/${id}/publish`).then(r => r.data),
  saveQuestions: (id: string, questions: Omit<Question, 'formId'>[]) =>
    http.put(`/forms/${id}/questions`, { questions }).then(r => r.data),
}

// ── Campaigns ─────────────────────────────────────────────────────────────
export const campaignsApi = {
  list:   ():                         Promise<Campaign[]>  => http.get('/campaigns').then(r => r.data),
  get:    (id: string):               Promise<Campaign>    => http.get(`/campaigns/${id}`).then(r => r.data),
  create: (body: CreateCampaignInput):Promise<Campaign>    => http.post('/campaigns', body).then(r => r.data),
  update: (id: string, body: UpdateCampaignInput): Promise<Campaign> => http.patch(`/campaigns/${id}`, body).then(r => r.data),
  delete: (id: string):               Promise<void>        => http.delete(`/campaigns/${id}`).then(() => undefined),
  launch: (id: string):               Promise<Campaign>    => http.post(`/campaigns/${id}/launch`).then(r => r.data),
  pause:  (id: string):               Promise<Campaign>    => http.post(`/campaigns/${id}/pause`).then(r => r.data),
}
