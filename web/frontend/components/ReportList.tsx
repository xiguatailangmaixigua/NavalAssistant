'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { fetchReports, type ReportInfo } from '@/lib/api'

const categoryLabels: Record<string, string> = {
  daily_briefings: '📅 日报',
  x: '🐦 X/Twitter',
  tactical: '🎯 战术分析',
  web3: '🔗 Web3',
  uncategorized: '📄 其他',
}

const categoryOrder = ['daily_briefings', 'tactical', 'web3', 'x', 'uncategorized']

function groupByCategory(reports: ReportInfo[]): Record<string, ReportInfo[]> {
  const groups: Record<string, ReportInfo[]> = {}

  for (const report of reports) {
    const category = report.category
    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push(report)
  }

  return groups
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function ReportList() {
  const { data: reports, error, isLoading } = useSWR('reports', fetchReports)

  if (isLoading) {
    return (
      <div className="text-center py-10 text-gray-500">
        加载报告列表...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500">
        加载失败: {error.message}
      </div>
    )
  }

  if (!reports || reports.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        暂无报告
      </div>
    )
  }

  const grouped = groupByCategory(reports)
  const sortedCategories = categoryOrder.filter(c => grouped[c]?.length > 0)

  // Add any categories not in the predefined order
  for (const category of Object.keys(grouped)) {
    if (!sortedCategories.includes(category)) {
      sortedCategories.push(category)
    }
  }

  return (
    <div className="space-y-8">
      {sortedCategories.map(category => (
        <section key={category}>
          <h2 className="text-lg font-medium text-gray-700 mb-3">
            {categoryLabels[category] || category}
          </h2>
          <div className="grid gap-2">
            {grouped[category].map(report => (
              <Link
                key={report.path}
                href={`/report/${report.path}`}
                className="report-item block p-4 bg-gray-50 rounded-lg border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">
                    {report.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDate(report.modified_at)}
                  </span>
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  {report.path}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
