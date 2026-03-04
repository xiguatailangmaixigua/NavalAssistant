/**
 * API client for Intel Briefing Reader backend
 */

const API_BASE = 'http://localhost:8001/api'

export interface ReportInfo {
  path: string
  name: string
  modified_at: string
  category: string
}

export interface ReportContent {
  path: string
  content: string
}

export interface Annotation {
  id: string
  report_path: string
  highlighted_text: string
  note: string
  anchor_prefix: string
  anchor_suffix: string
  anchor_offset: number
  color: string
  tags: string[]
  created_at: string
  updated_at: string
}

export interface AnnotationCreate {
  report_path: string
  highlighted_text: string
  note: string
  anchor_prefix: string
  anchor_suffix: string
  anchor_offset: number
  color: string
  tags: string[]
}

export interface AnnotationUpdate {
  note?: string
  color?: string
  tags?: string[]
}

// Reports API
export async function fetchReports(): Promise<ReportInfo[]> {
  const res = await fetch(`${API_BASE}/reports`)
  if (!res.ok) throw new Error('Failed to fetch reports')
  const data = await res.json()
  return data.reports
}

export async function fetchReport(path: string): Promise<ReportContent> {
  const res = await fetch(`${API_BASE}/reports/${encodeURIComponent(path)}`)
  if (!res.ok) throw new Error('Failed to fetch report')
  return res.json()
}

// Annotations API
export async function fetchAnnotations(reportPath?: string, tag?: string): Promise<Annotation[]> {
  const params = new URLSearchParams()
  if (reportPath) params.set('report_path', reportPath)
  if (tag) params.set('tag', tag)

  const url = `${API_BASE}/annotations${params.toString() ? '?' + params.toString() : ''}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch annotations')
  const data = await res.json()
  return data.annotations
}

export async function createAnnotation(data: AnnotationCreate): Promise<Annotation> {
  const res = await fetch(`${API_BASE}/annotations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create annotation')
  return res.json()
}

export async function updateAnnotation(id: string, data: AnnotationUpdate): Promise<Annotation> {
  const res = await fetch(`${API_BASE}/annotations/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to update annotation')
  return res.json()
}

export async function deleteAnnotation(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/annotations/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete annotation')
}
