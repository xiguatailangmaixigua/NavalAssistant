'use client'

import useSWR from 'swr'
import { fetchReport, type ReportContent } from '@/lib/api'

export function useReport(path: string) {
  const { data, error, isLoading } = useSWR(
    path ? ['report', path] : null,
    () => fetchReport(path),
    {
      revalidateOnFocus: false,
    }
  )

  return {
    report: data,
    error,
    isLoading,
  }
}
