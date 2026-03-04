'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import rehypeHighlight from 'rehype-highlight'
import { useMemo } from 'react'
import { type Annotation } from '@/lib/api'
import { findTextByAnchor } from '@/lib/selection'

interface MarkdownRendererProps {
  content: string
  annotations: Annotation[]
}

/**
 * Apply highlights to markdown content
 */
function applyHighlights(content: string, annotations: Annotation[]): string {
  if (!annotations.length) return content

  // Sort annotations by offset (descending) to apply from end to start
  // This prevents offset shifts from affecting subsequent replacements
  const sorted = [...annotations].sort((a, b) => b.anchor_offset - a.anchor_offset)

  let result = content

  for (const ann of sorted) {
    const found = findTextByAnchor(result, {
      text: ann.highlighted_text,
      prefix: ann.anchor_prefix,
      suffix: ann.anchor_suffix,
      offset: ann.anchor_offset,
    })

    if (found) {
      const before = result.slice(0, found.start)
      const highlighted = result.slice(found.start, found.end)
      const after = result.slice(found.end)

      // Wrap in mark tag with data attributes
      const mark = `<mark data-id="${ann.id}" data-color="${ann.color}">${highlighted}</mark>`
      result = before + mark + after
    }
  }

  return result
}

export function MarkdownRenderer({ content, annotations }: MarkdownRendererProps) {
  const highlightedContent = useMemo(
    () => applyHighlights(content, annotations),
    [content, annotations]
  )

  return (
    <div className="prose prose-gray max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={{
          // Open links in new tab
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            >
              {children}
            </a>
          ),
          // Handle mark elements for highlights
          mark: ({ children, ...props }) => {
            const dataProps = props as Record<string, string>
            return (
              <mark
                data-id={dataProps['data-id']}
                data-color={dataProps['data-color']}
                onClick={() => {
                  // Could trigger showing annotation details
                  const id = dataProps['data-id']
                  if (id) {
                    const event = new CustomEvent('highlight-click', { detail: { id } })
                    document.dispatchEvent(event)
                  }
                }}
              >
                {children}
              </mark>
            )
          },
        }}
      >
        {highlightedContent}
      </ReactMarkdown>
    </div>
  )
}
