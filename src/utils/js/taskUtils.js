export function getPriorityLabel(priority) {
    const labels = {
      high: 'High',
      medium: 'Medium',
      low: 'Low'
    }
    return labels[priority] || 'Low'
  }
  
  export function sanitizeInput(input) {
    if (typeof input !== 'string') return ''
  
    return input
      .replace(/[<>\"'&]/g, '')
      .slice(0, 1000)
      .trim()
  }
  
  export function blurActiveElement() {
    if (document.activeElement) {
      document.activeElement.blur()
    }
  }