import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { formsApi } from '../lib/api.js';
export const formKeys = {
    all: () => ['forms'],
    detail: (id) => ['forms', id],
};
export function useForms() {
    return useQuery({
        queryKey: formKeys.all(),
        queryFn: formsApi.list,
    });
}
export function useForm(id) {
    return useQuery({
        queryKey: formKeys.detail(id),
        queryFn: () => formsApi.get(id),
        enabled: !!id,
    });
}
export function useCreateForm() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body) => formsApi.create(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.all() }),
    });
}
export function useUpdateForm(id) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body) => formsApi.update(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: formKeys.all() });
            qc.invalidateQueries({ queryKey: formKeys.detail(id) });
        },
    });
}
export function useDeleteForm() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => formsApi.delete(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.all() }),
    });
}
export function useSaveQuestions(formId) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (questions) => formsApi.saveQuestions(formId, questions),
        onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.detail(formId) }),
    });
}
export function usePublishForm() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => formsApi.publish(id),
        onSuccess: (_data, id) => {
            qc.invalidateQueries({ queryKey: formKeys.all() });
            qc.invalidateQueries({ queryKey: formKeys.detail(id) });
        },
    });
}
