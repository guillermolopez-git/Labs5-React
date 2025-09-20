import { useLocalStorage } from "./useLocalStorage";
import { useMemo } from "react";

export const useTasks = () => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  const addTask = (task) => {
    setTasks(prevTasks => [...prevTasks, task]);
  };

  const removeTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { 
              ...task, 
              completed: !task.completed,
              completedAt: !task.completed ? new Date().toISOString() : null
            }
          : task
      )
    );
  };

  const updateTask = (id, updates) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const clearCompleted = () => {
    setTasks(prevTasks => prevTasks.filter(t => !t.completed));
  };

  // Funciones de filtrado avanzado
  const getFilteredTasks = (filter, search, sort) => {
    let filtered = [...tasks];

    // Aplicar filtros
    switch (filter) {
      case "completed":
        filtered = filtered.filter(t => t.completed);
        break;
      case "pending":
        filtered = filtered.filter(t => !t.completed);
        break;
      case "overdue":
        filtered = filtered.filter(t => {
          if (!t.dueDate || t.completed) return false;
          return new Date(t.dueDate) < new Date();
        });
        break;
      case "today":
        filtered = filtered.filter(t => {
          if (!t.dueDate) return false;
          const today = new Date().toDateString();
          return new Date(t.dueDate).toDateString() === today;
        });
        break;
      case "high-priority":
        filtered = filtered.filter(t => t.priority === "high" || t.priority === "urgent");
        break;
    }

    // Aplicar búsqueda
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower) ||
        (t.description && t.description.toLowerCase().includes(searchLower))
      );
    }

    // Aplicar ordenamiento
    filtered.sort((a, b) => {
      switch (sort) {
        case "dueDate":
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case "priority":
          const priorities = { urgent: 4, high: 3, normal: 2, low: 1 };
          return (priorities[b.priority] || 2) - (priorities[a.priority] || 2);
        case "title":
          return a.title.localeCompare(b.title);
        case "category":
          return a.category.localeCompare(b.category);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return filtered;
  };

  // Estadísticas calculadas
  const taskStats = useMemo(() => {
    const now = new Date();
    const today = now.toDateString();
    
    const stats = {
      all: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      pending: tasks.filter(t => !t.completed).length,
      overdue: tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < now).length,
      today: tasks.filter(t => t.dueDate && new Date(t.dueDate).toDateString() === today).length,
      highPriority: tasks.filter(t => t.priority === "high" || t.priority === "urgent").length
    };

    return stats;
  }, [tasks]);

  return {
    tasks,
    addTask,
    removeTask,
    toggleTask,
    updateTask,
    clearCompleted,
    getFilteredTasks,
    taskStats
  };
};