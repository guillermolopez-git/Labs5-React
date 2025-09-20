export const createTask = (title, category = "General") => {
  return {
    id: Date.now(),
    title,
    category,
    completed: false,
    createdAt: new Date().toISOString(),
  };
};
