import { NotesArchive } from '@/components/NotesArchive'

export default function ArchivePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">笔记归档</h1>
        <p className="text-gray-500 mt-1">查看和搜索所有标注笔记</p>
      </div>
      <NotesArchive />
    </div>
  )
}
