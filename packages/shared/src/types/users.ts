export type UserRole = 'admin' | 'editor' | 'viewer'
export type WorkspacePlan = 'free' | 'starter' | 'business' | 'enterprise'

export interface Workspace {
  id: string
  name: string
  slug: string
  plan: WorkspacePlan
  logoUrl: string | null
  createdAt: string
}

export interface User {
  id: string
  cognitoId: string
  email: string
  name: string
  workspaceId: string
  role: UserRole
  avatarUrl: string | null
  createdAt: string
}
