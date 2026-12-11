import sanitizeHtml from 'sanitize-html'

// Strip all tags from WordPress HTML (replaces the old Eleventy `sanitize` filter).
export function sanitize(html) {
  return sanitizeHtml(html ?? '', {
    allowedTags: [],
    allowedAttributes: {},
  })
}

// Replaces the old Nunjucks `truncate(length, killwords, end)` filter.
export function truncate(text, length = 140, end = '…') {
  const value = text ?? ''
  if (value.length <= length) return value
  return value.slice(0, Math.max(0, length - end.length)) + end
}
