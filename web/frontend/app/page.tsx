import { ReportList } from '@/components/ReportList'

export default function HomePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">情报简报</h1>
        <p className="text-gray-500 mt-1">选择一份报告开始阅读</p>
      </div>
      <ReportList />
    </div>
  )
}
