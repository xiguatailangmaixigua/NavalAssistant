import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Intel Briefing Reader',
  description: '情报简报阅读器 - 阅读、标注、归档',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="text-xl">📡</span>
              <span className="font-semibold text-gray-900">Intel Briefing</span>
            </a>
            <nav className="flex items-center gap-4">
              <a href="/" className="text-sm text-gray-600 hover:text-gray-900">
                报告列表
              </a>
              <a href="/archive" className="text-sm text-gray-600 hover:text-gray-900">
                笔记归档
              </a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  )
}
