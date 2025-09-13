function handleError(error, context = 'Unknown') {
    console.error(`Error in ${context}:`, error)
  }
  
  export function safeLocalStorageOperation(operation, fallback = null) {
    try {
      return operation()
    } catch (error) {
      handleError(error, 'localStorage operation')
      return fallback
    }
  }
  
  export function saveTasksToLocalStorage(tasks) {
    try {
      const tasksString = JSON.stringify(tasks);
      if (tasksString.length > 1000000) { // 1MB max
        throw new Error('Task data too large to save.');
      }
      localStorage.setItem('tasks', tasksString);
    } catch (error) {
      handleError(error, 'saving tasks to localStorage');
    }
  }
  
  export function loadTasksFromLocalStorage() {
    const savedTasks = safeLocalStorageOperation(() => localStorage.getItem('tasks'));
    if (!savedTasks) return [];
  
    try {
      const parsed = JSON.parse(savedTasks);
  
      if (!Array.isArray(parsed)) {
        throw new Error('Invalid task data format');
      }
  
      const maxTasks = 1000;
      const tasksToProcess = parsed.slice(0, maxTasks);
  
      const validatedTasks = [];
      tasksToProcess.forEach(task => {
        if (task && typeof task === 'object' && !Array.isArray(task)) {
          const validatedTask = {
            id: String(task.id || ''),
            text: String(task.text || '').slice(0, 1000),
            done: Boolean(task.done),
            priority: ['high', 'medium', 'low'].includes(task.priority) ? task.priority : 'medium',
            dueDate: task.dueDate || null,
            dueTime: task.dueTime || null
          };
  
          if (validatedTask.id && validatedTask.text.trim()) {
            validatedTasks.push(validatedTask);
          }
        }
      });
      return validatedTasks;
    } catch (e) {
      console.warn('Failed to load saved tasks:', e);
      localStorage.removeItem('tasks'); // clear corrupt tasks
      return [];
    }
  }
  
  export function loadThemeFromLocalStorage() {
    return safeLocalStorageOperation(() => localStorage.getItem('theme'));
  }
  
  export function saveThemeToLocalStorage(theme) {
    safeLocalStorageOperation(() => {
      localStorage.setItem('theme', theme);
    });
  }