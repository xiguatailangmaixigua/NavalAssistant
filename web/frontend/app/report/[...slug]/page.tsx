'use client'

import { useParams } from 'next/navigation'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import { NotesSidebar } from '@/components/NotesSidebar'
import { AnnotationPopover } from '@/components/AnnotationPopover'
import { useReport } from '@/hooks/useReport'
import { useAnnotations } from '@/hooks/useAnnotations'
import { useTextSelection } from '@/hooks/useTextSelection'
import { useState } from 'react'

export default function ReportPage() {
  const params = useParams()
  const slug = params.slug as string[]
  const reportPath = slug?.join('/') || ''

  const { report, isLoading, error } = useReport(reportPath)
  const { annotations, createAnnotation, updateAnnotation, deleteAnnotation, mutate } = useAnnotations(reportPath)
  const { selection, clearSelection } = useTextSelection()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-500">加载中...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-red-500">加载失败: {error.message}</div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-500">报告不存在</div>
      </div>
    )
  }

  const handleSaveAnnotation = async (data: {
    highlightedText: string
    note: string
    color: string
    anchorPrefix: string
    anchorSuffix: string
    anchorOffset: number
  }) => {
    await createAnnotation({
      report_path: reportPath,
      highlighted_text: data.highlightedText,
      note: data.note,
      color: data.color,
      anchor_prefix: data.anchorPrefix,
      anchor_suffix: data.anchorSuffix,
      anchor_offset: data.anchorOffset,
      tags: [],
    })
    clearSelection()
    mutate()
  }

  return (
    <div className="flex gap-4">
      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {reportPath.split('/').pop()?.replace('.md', '')}
            </h1>
            <p className="text-sm text-gray-500">{reportPath}</p>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            {sidebarOpen ? '隐藏笔记' : '显示笔记'} ({annotations.length})
          </button>
        </div>

        <article className="bg-white rounded-lg shadow-sm p-8">
          <MarkdownRenderer
            content={report.content}
            annotations={annotations}
          />
        </article>
      </div>

      {/* Annotation popover */}
      {selection && (
        <AnnotationPopover
          selection={selection}
          onSave={handleSaveAnnotation}
          onCancel={clearSelection}
        />
      )}

      {/* Notes sidebar */}
      {sidebarOpen && (
        <NotesSidebar
          annotations={annotations}
          onUpdate={updateAnnotation}
          onDelete={deleteAnnotation}
          onClose={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
