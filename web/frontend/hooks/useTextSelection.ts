'use client'

import { useState, useEffect, useCallback } from 'react'
import { serializeSelection, type SelectionAnchor } from '@/lib/selection'

export function useTextSelection(containerSelector: string = '.prose') {
  const [selection, setSelection] = useState<SelectionAnchor | null>(null)

  const handleMouseUp = useCallback(() => {
    // Small delay to ensure selection is complete
    setTimeout(() => {
      const anchor = serializeSelection(containerSelector)
      setSelection(anchor)
    }, 10)
  }, [containerSelector])

  const clearSelection = useCallback(() => {
    setSelection(null)
    window.getSelection()?.removeAllRanges()
  }, [])

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [handleMouseUp])

  return {
    selection,
    clearSelection,
  }
}
