'use client'

import useSWR from 'swr'
import {
  fetchAnnotations,
  createAnnotation as apiCreateAnnotation,
  updateAnnotation as apiUpdateAnnotation,
  deleteAnnotation as apiDeleteAnnotation,
  type Annotation,
  type AnnotationCreate,
  type AnnotationUpdate,
} from '@/lib/api'

export function useAnnotations(reportPath?: string) {
  const { data, error, isLoading, mutate } = useSWR(
    ['annotations', reportPath],
    () => fetchAnnotations(reportPath),
    {
      revalidateOnFocus: false,
    }
  )

  const createAnnotation = async (data: AnnotationCreate) => {
    const newAnnotation = await apiCreateAnnotation(data)
    mutate()
    return newAnnotation
  }

  const updateAnnotation = async (id: string, data: AnnotationUpdate) => {
    const updated = await apiUpdateAnnotation(id, data)
    mutate()
    return updated
  }

  const deleteAnnotation = async (id: string) => {
    await apiDeleteAnnotation(id)
    mutate()
  }

  return {
    annotations: data || [],
    error,
    isLoading,
    mutate,
    createAnnotation,
    updateAnnotation,
    deleteAnnotation,
  }
}

export function useAllAnnotations(tag?: string) {
  const { data, error, isLoading, mutate } = useSWR(
    ['all-annotations', tag],
    () => fetchAnnotations(undefined, tag),
    {
      revalidateOnFocus: false,
    }
  )

  return {
    annotations: data || [],
    error,
    isLoading,
    mutate,
  }
}
