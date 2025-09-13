const emptyEmojis = ['📝', '✨', '🌱', '📌', '🚀', '✅', '📋', '🕒', '📅', '🛠️', '⚡']
const emptyTitles = ['No tasks set','Nothing here yet']
const emptyDescs = ['Add your first task to get started.','Type a task above and press Add.', 'Add a task to begin.', 'Your todo list is empty']

export function generateEmptyState() {
  const emoji = emptyEmojis[Math.floor(Math.random() * emptyEmojis.length)]
  const title = emptyTitles[Math.floor(Math.random() * emptyTitles.length)]
  const desc = emptyDescs[Math.floor(Math.random() * emptyDescs.length)]
  return { emoji, title, desc }
}