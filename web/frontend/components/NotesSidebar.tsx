'use client'

import { useState } from 'react'
import { type Annotation, type AnnotationUpdate } from '@/lib/api'

interface NotesSidebarProps {
  annotations: Annotation[]
  onUpdate: (id: string, data: AnnotationUpdate) => Promise<Annotation>
  onDelete: (id: string) => Promise<void>
  onClose: () => void
}

const colorClasses: Record<string, string> = {
  yellow: 'bg-yellow-100 border-yellow-300',
  green: 'bg-green-100 border-green-300',
  blue: 'bg-blue-100 border-blue-300',
  pink: 'bg-pink-100 border-pink-300',
  purple: 'bg-purple-100 border-purple-300',
}

export function NotesSidebar({ annotations, onUpdate, onDelete, onClose }: NotesSidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editNote, setEditNote] = useState('')

  const handleEdit = (ann: Annotation) => {
    setEditingId(ann.id)
    setEditNote(ann.note)
  }

  const handleSaveEdit = async (id: string) => {
    await onUpdate(id, { note: editNote })
    setEditingId(null)
    setEditNote('')
  }

  const handleDelete = async (id: string) => {
    if (confirm('确定删除这条标注吗？')) {
      await onDelete(id)
    }
  }

  const scrollToHighlight = (id: string) => {
    const mark = document.querySelector(`mark[data-id="${id}"]`)
    if (mark) {
      mark.scrollIntoView({ behavior: 'smooth', block: 'center' })
      // Flash effect
      mark.classList.add('ring-2', 'ring-blue-500')
      setTimeout(() => {
        mark.classList.remove('ring-2', 'ring-blue-500')
      }, 1500)
    }
  }

  return (
    <div className="w-80 flex-shrink-0 bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-20">
      <div className="p-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-medium text-gray-900">笔记 ({annotations.length})</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      <div className="max-h-[70vh] overflow-y-auto">
        {annotations.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            暂无笔记，选中文本开始标注
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {annotations.map(ann => (
              <div
                key={ann.id}
                className={`p-3 ${colorClasses[ann.color] || colorClasses.yellow} border-l-4`}
              >
                {/* Highlighted text */}
                <div
                  className="text-sm text-gray-700 cursor-pointer hover:underline line-clamp-2"
                  onClick={() => scrollToHighlight(ann.id)}
                  title="点击定位"
                >
                  "{ann.highlighted_text.slice(0, 80)}{ann.highlighted_text.length > 80 ? '...' : ''}"
                </div>

                {/* Note */}
                {editingId === ann.id ? (
                  <div className="mt-2">
                    <textarea
                      value={editNote}
                      onChange={e => setEditNote(e.target.value)}
                      className="w-full p-2 text-sm border border-gray-200 rounded resize-none"
                      rows={2}
                    />
                    <div className="flex gap-2 mt-1">
                      <button
                        onClick={() => handleSaveEdit(ann.id)}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        保存
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-xs text-gray-500 hover:underline"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : ann.note ? (
                  <div className="mt-2 text-sm text-gray-600 bg-white/50 p-2 rounded">
                    {ann.note}
                  </div>
                ) : null}

                {/* Actions */}
                <div className="mt-2 flex gap-3 text-xs">
                  <button
                    onClick={() => handleEdit(ann)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(ann.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
