'use client'

import { useState } from 'react'
import { type SelectionAnchor } from '@/lib/selection'

interface AnnotationPopoverProps {
  selection: SelectionAnchor
  onSave: (data: {
    highlightedText: string
    note: string
    color: string
    anchorPrefix: string
    anchorSuffix: string
    anchorOffset: number
  }) => void
  onCancel: () => void
}

const colors = [
  { name: 'yellow', class: 'bg-yellow-300' },
  { name: 'green', class: 'bg-green-300' },
  { name: 'blue', class: 'bg-blue-300' },
  { name: 'pink', class: 'bg-pink-300' },
  { name: 'purple', class: 'bg-purple-300' },
]

export function AnnotationPopover({ selection, onSave, onCancel }: AnnotationPopoverProps) {
  const [note, setNote] = useState('')
  const [color, setColor] = useState('yellow')

  const handleSave = () => {
    onSave({
      highlightedText: selection.text,
      note,
      color,
      anchorPrefix: selection.prefix,
      anchorSuffix: selection.suffix,
      anchorOffset: selection.offset,
    })
  }

  // Position the popover above the selection
  const style: React.CSSProperties = {
    position: 'fixed',
    top: selection.rect.top - 10,
    left: selection.rect.left + selection.rect.width / 2,
    transform: 'translate(-50%, -100%)',
    zIndex: 100,
  }

  return (
    <div
      style={style}
      className="bg-white rounded-lg shadow-lg border border-gray-200 p-3 w-72"
    >
      {/* Selected text preview */}
      <div className="text-sm text-gray-600 mb-2 line-clamp-2 italic">
        "{selection.text.slice(0, 100)}{selection.text.length > 100 ? '...' : ''}"
      </div>

      {/* Color picker */}
      <div className="flex gap-2 mb-3">
        {colors.map(c => (
          <button
            key={c.name}
            onClick={() => setColor(c.name)}
            className={`w-6 h-6 rounded-full ${c.class} ${
              color === c.name ? 'ring-2 ring-offset-1 ring-gray-400' : ''
            }`}
            title={c.name}
          />
        ))}
      </div>

      {/* Note input */}
      <textarea
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="添加笔记 (可选)..."
        className="w-full p-2 text-sm border border-gray-200 rounded resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
        rows={2}
      />

      {/* Actions */}
      <div className="flex justify-end gap-2 mt-2">
        <button
          onClick={onCancel}
          className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
        >
          取消
        </button>
        <button
          onClick={handleSave}
          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          保存
        </button>
      </div>
    </div>
  )
}
