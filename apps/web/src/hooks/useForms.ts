import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { formsApi } from '../lib/api.js'
import type { CreateFormInput, UpdateFormInput, Question } from '@surveyos/shared'

export const formKeys = {
  all:    ()       => ['forms'] as const,
  detail: (id: string) => ['forms', id] as const,
}

export function useForms() {
  return useQuery({
    queryKey: formKeys.all(),
    queryFn: formsApi.list,
  })
}

export function useForm(id: string) {
  return useQuery({
    queryKey: formKeys.detail(id),
    queryFn: () => formsApi.get(id),
    enabled: !!id,
  })
}

export function useCreateForm() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: CreateFormInput) => formsApi.create(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.all() }),
  })
}

export function useUpdateForm(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: UpdateFormInput) => formsApi.update(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: formKeys.all() })
      qc.invalidateQueries({ queryKey: formKeys.detail(id) })
    },
  })
}

export function useDeleteForm() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => formsApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.all() }),
  })
}

export function useSaveQuestions(formId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (questions: Omit<Question, 'formId'>[]) =>
      formsApi.saveQuestions(formId, questions),
    onSuccess: () => qc.invalidateQueries({ queryKey: formKeys.detail(formId) }),
  })
}

export function usePublishForm() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => formsApi.publish(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: formKeys.all() })
      qc.invalidateQueries({ queryKey: formKeys.detail(id) })
    },
  })
}
