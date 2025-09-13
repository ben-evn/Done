export function formatMonthYear(date) {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }
  
  export function formatDate(date) {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    })
  }
  
  export function formatDueDate(dateString) {
    if (!dateString) return ''
  
    const date = parseDateString(dateString)
    if (!date) return ''
    const options = {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }
    return date.toLocaleDateString('en-US', options)
  }
  
  export function formatTime(timeString) {
    const t = validateTimeString(timeString)
    if (!t) return ''
    const [hh, mm] = t.split(':').map(Number)
    const d = new Date()
    d.setHours(hh, mm, 0, 0)
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  }
  
  export function formatDueDateTime(dateString, timeString) {
    const dateLabel = formatDueDate(dateString)
    const timeLabel = formatTime(timeString)
    if (dateLabel && timeLabel) return { dateLabel, timeLabel }
    if (dateLabel) return { dateLabel, timeLabel: '' }
    return { dateLabel: '', timeLabel: '' }
  }
  
  export function validateDateString(dateString) {
    if (!dateString || typeof dateString !== 'string') return null
  
    const ddmmyyyy = /^\d{2}-\d{2}-\d{4}$/
    const yyyymmdd = /^\d{4}-\d{2}-\d{2}$/
    let day, month, year
    if (ddmmyyyy.test(dateString)) {
      const [d, m, y] = dateString.split('-')
      day = Number(d); month = Number(m); year = Number(y)
    } else if (yyyymmdd.test(dateString)) {
      const [y, m, d] = dateString.split('-')
      day = Number(d); month = Number(m); year = Number(y)
    } else {
      return null
    }
    if (year < 1900 || year > 2100) return null
    if (month < 1 || month > 12) return null
    if (day < 1 || day > 31) return null
    const date = new Date(year, month - 1, day)
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
    const dd = String(day).padStart(2, '0')
    const mm = String(month).padStart(2, '0')
    const yyyy = String(year).padStart(4, '0')
    return `${dd}-${mm}-${yyyy}`
  }
  
  export function validateTimeString(timeString) {
    if (!timeString || typeof timeString !== 'string') return null
    const hhmm = /^\d{2}:\d{2}$/
    if (!hhmm.test(timeString)) return null
    const [h, m] = timeString.split(':').map(Number)
    if (h < 0 || h > 23) return null
    if (m < 0 || m > 59) return null
    const hh = String(h).padStart(2, '0')
    const mm = String(m).padStart(2, '0')
    return `${hh}:${mm}`
  }
  
  export function parseDateString(dateString) {
    const normalized = validateDateString(dateString)
    if (!normalized) return null
    const [dd, mm, yyyy] = normalized.split('-').map(Number)
    return new Date(yyyy, mm - 1, dd)
  }
  
  export function isToday(date) {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }
  
  export function getCalendarDays(currentMonth) {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
  
    const days = []
    for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      days.push(date)
    }
    return days
  }
  
  export function getWeekdays() {
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }