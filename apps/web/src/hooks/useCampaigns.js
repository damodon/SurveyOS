import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { campaignsApi } from '../lib/api.js';
export const campaignKeys = {
    all: () => ['campaigns'],
    detail: (id) => ['campaigns', id],
};
export function useCampaigns() {
    return useQuery({
        queryKey: campaignKeys.all(),
        queryFn: campaignsApi.list,
    });
}
export function useCampaign(id) {
    return useQuery({
        queryKey: campaignKeys.detail(id),
        queryFn: () => campaignsApi.get(id),
        enabled: !!id,
    });
}
export function useCreateCampaign() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body) => campaignsApi.create(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
    });
}
export function useUpdateCampaign(id) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body) => campaignsApi.update(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: campaignKeys.all() });
            qc.invalidateQueries({ queryKey: campaignKeys.detail(id) });
        },
    });
}
export function useLaunchCampaign() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => campaignsApi.launch(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
    });
}
export function useDeleteCampaign() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => campaignsApi.delete(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: campaignKeys.all() }),
    });
}
