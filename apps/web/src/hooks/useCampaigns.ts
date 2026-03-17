import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { campaignsApi } from '../lib/api.js'
import type { CreateCampaignInput, UpdateCampaignInput } from '@surveyos/shared'

export const campaignKeys = {
  all:    ()           => ['campaigns'] as const,
  detail: (id: string) => ['campaigns', id] as const,
}

export function useCampaigns() {
  return useQuery({
    queryKey: campaignKeys.all(),
    queryFn: campaignsApi.list,
  })
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: campaignKeys.detail(id),
    queryFn: () => campaignsApi.get(id),
    enabled: !!id,
  })
}

export function useCreateCampaign() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateCampaignInput) => campaignsApi.create(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
  })
}

export function useUpdateCampaign(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: UpdateCampaignInput) => campaignsApi.update(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: campaignKeys.all() })
      qc.invalidateQueries({ queryKey: campaignKeys.detail(id) })
    },
  })
}

export function useLaunchCampaign() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => campaignsApi.launch(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
  })
}

export function useDeleteCampaign() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => campaignsApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
  })
}
