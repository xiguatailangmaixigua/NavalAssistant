/**
 * Text selection serialization utilities
 * Implements W3C TextQuoteSelector-like anchoring
 */

export interface SelectionAnchor {
  text: string
  prefix: string
  suffix: string
  offset: number
  rect: DOMRect
}

const CONTEXT_LENGTH = 30

/**
 * Get the text content of an element, preserving structure
 */
function getTextContent(element: Element): string {
  return element.textContent || ''
}

/**
 * Serialize the current text selection into an anchor
 */
export function serializeSelection(containerSelector: string = '.prose'): SelectionAnchor | null {
  const selection = window.getSelection()
  if (!selection || selection.isCollapsed || !selection.rangeCount) {
    return null
  }

  const range = selection.getRangeAt(0)
  const text = selection.toString().trim()

  if (!text) return null

  // Find the container element
  const container = document.querySelector(containerSelector)
  if (!container) return null

  // Check if selection is within the container
  if (!container.contains(range.commonAncestorContainer)) {
    return null
  }

  // Get full text content of container
  const fullText = getTextContent(container)

  // Find the offset of the selected text in the full content
  const selectedText = text
  const offset = fullText.indexOf(selectedText)

  // Extract prefix and suffix
  const prefixStart = Math.max(0, offset - CONTEXT_LENGTH)
  const suffixEnd = Math.min(fullText.length, offset + selectedText.length + CONTEXT_LENGTH)

  const prefix = fullText.slice(prefixStart, offset)
  const suffix = fullText.slice(offset + selectedText.length, suffixEnd)

  // Get bounding rect for popover positioning
  const rect = range.getBoundingClientRect()

  return {
    text: selectedText,
    prefix,
    suffix,
    offset: offset >= 0 ? offset : 0,
    rect,
  }
}

/**
 * Find text in content using anchor data (prefix/suffix/offset)
 * Returns the start and end indices if found
 */
export function findTextByAnchor(
  content: string,
  anchor: { text: string; prefix: string; suffix: string; offset: number }
): { start: number; end: number } | null {
  const { text, prefix, suffix, offset } = anchor

  // Strategy 1: Try exact match with prefix + text + suffix
  if (prefix && suffix) {
    const pattern = prefix + text + suffix
    const idx = content.indexOf(pattern)
    if (idx >= 0) {
      return {
        start: idx + prefix.length,
        end: idx + prefix.length + text.length,
      }
    }
  }

  // Strategy 2: Try with just prefix
  if (prefix) {
    const pattern = prefix + text
    const idx = content.indexOf(pattern)
    if (idx >= 0) {
      return {
        start: idx + prefix.length,
        end: idx + prefix.length + text.length,
      }
    }
  }

  // Strategy 3: Try with just suffix
  if (suffix) {
    const pattern = text + suffix
    const idx = content.indexOf(pattern)
    if (idx >= 0) {
      return {
        start: idx,
        end: idx + text.length,
      }
    }
  }

  // Strategy 4: Fallback to offset
  if (offset >= 0 && content.slice(offset, offset + text.length) === text) {
    return {
      start: offset,
      end: offset + text.length,
    }
  }

  // Strategy 5: Simple text search
  const idx = content.indexOf(text)
  if (idx >= 0) {
    return {
      start: idx,
      end: idx + text.length,
    }
  }

  return null
}
