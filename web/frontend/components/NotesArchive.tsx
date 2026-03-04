'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useAllAnnotations } from '@/hooks/useAnnotations'
import { type Annotation } from '@/lib/api'

const colorClasses: Record<string, string> = {
  yellow: 'bg-yellow-100 border-yellow-300',
  green: 'bg-green-100 border-green-300',
  blue: 'bg-blue-100 border-blue-300',
  pink: 'bg-pink-100 border-pink-300',
  purple: 'bg-purple-100 border-purple-300',
}

export function NotesArchive() {
  const { annotations, isLoading, error } = useAllAnnotations()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReport, setSelectedReport] = useState<string>('')
  const [selectedTag, setSelectedTag] = useState<string>('')

  // Get unique reports and tags
  const { reports, tags } = useMemo(() => {
    const reportSet = new Set<string>()
    const tagSet = new Set<string>()

    for (const ann of annotations) {
      reportSet.add(ann.report_path)
      for (const tag of ann.tags) {
        tagSet.add(tag)
      }
    }

    return {
      reports: Array.from(reportSet).sort(),
      tags: Array.from(tagSet).sort(),
    }
  }, [annotations])

  // Filter annotations
  const filtered = useMemo(() => {
    return annotations.filter(ann => {
      // Report filter
      if (selectedReport && ann.report_path !== selectedReport) {
        return false
      }

      // Tag filter
      if (selectedTag && !ann.tags.includes(selectedTag)) {
        return false
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesText = ann.highlighted_text.toLowerCase().includes(query)
        const matchesNote = ann.note.toLowerCase().includes(query)
        if (!matchesText && !matchesNote) {
          return false
        }
      }

      return true
    })
  }, [annotations, selectedReport, selectedTag, searchQuery])

  // Group by report
  const grouped = useMemo(() => {
    const groups: Record<string, Annotation[]> = {}
    for (const ann of filtered) {
      if (!groups[ann.report_path]) {
        groups[ann.report_path] = []
      }
      groups[ann.report_path].push(ann)
    }
    return groups
  }, [filtered])

  if (isLoading) {
    return <div className="text-center py-10 text-gray-500">加载中...</div>
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">加载失败</div>
  }

  return (
    <div>
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索笔记内容..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>

          {/* Report filter */}
          <select
            value={selectedReport}
            onChange={e => setSelectedReport(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
          >
            <option value="">所有报告</option>
            {reports.map(r => (
              <option key={r} value={r}>
                {r.split('/').pop()?.replace('.md', '')}
              </option>
            ))}
          </select>

          {/* Tag filter */}
          {tags.length > 0 && (
            <select
              value={selectedTag}
              onChange={e => setSelectedTag(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-400"
            >
              <option value="">所有标签</option>
              {tags.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          )}
        </div>

        <div className="mt-3 text-sm text-gray-500">
          共 {filtered.length} 条笔记
        </div>
      </div>

      {/* Results */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          暂无匹配的笔记
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([reportPath, anns]) => (
            <div key={reportPath} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <Link
                  href={`/report/${reportPath}`}
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {reportPath.split('/').pop()?.replace('.md', '')}
                </Link>
                <div className="text-xs text-gray-500 mt-0.5">{reportPath}</div>
              </div>

              <div className="divide-y divide-gray-100">
                {anns.map(ann => (
                  <div
                    key={ann.id}
                    className={`p-4 ${colorClasses[ann.color] || ''} border-l-4`}
                  >
                    <Link
                      href={`/report/${ann.report_path}#ann-${ann.id}`}
                      className="block"
                    >
                      <div className="text-sm text-gray-700">
                        "{ann.highlighted_text.slice(0, 150)}{ann.highlighted_text.length > 150 ? '...' : ''}"
                      </div>
                      {ann.note && (
                        <div className="mt-2 text-sm text-gray-600 bg-white/50 p-2 rounded">
                          {ann.note}
                        </div>
                      )}
                      {ann.tags.length > 0 && (
                        <div className="mt-2 flex gap-1">
                          {ann.tags.map(tag => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-xs bg-gray-200 text-gray-600 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="mt-2 text-xs text-gray-400">
                        {new Date(ann.created_at).toLocaleString('zh-CN')}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
