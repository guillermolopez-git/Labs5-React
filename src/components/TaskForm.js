import React, { useState } from "react";

const createTask = (title, category = "General", priority = "normal", dueDate = null, description = "") => {
  return {
    id: Date.now() + Math.random().toString(36).substr(2, 9),
    title,
    category,
    priority,
    description,
    dueDate,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completedAt: null
  };
};

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState("normal");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = [
    { value: "General", icon: "📋", color: "#6366f1" },
    { value: "Trabajo", icon: "💼", color: "#f59e0b" },
    { value: "Estudio", icon: "📚", color: "#10b981" },
    { value: "Personal", icon: "👤", color: "#ef4444" },
    { value: "Salud", icon: "🏥", color: "#8b5cf6" },
    { value: "Hogar", icon: "🏠", color: "#06b6d4" },
    { value: "Finanzas", icon: "💰", color: "#84cc16" }
  ];

  const priorities = [
    { value: "low", label: "Baja", icon: "🟢", color: "#10b981" },
    { value: "normal", label: "Normal", icon: "🟡", color: "#f59e0b" },
    { value: "high", label: "Alta", icon: "🔴", color: "#ef4444" },
    { value: "urgent", label: "Urgente", icon: "🚨", color: "#dc2626" }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = "El título es requerido";
    } else if (title.trim().length < 3) {
      newErrors.title = "El título debe tener al menos 3 caracteres";
    }
    
    if (dueDate && new Date(dueDate) < new Date().setHours(0,0,0,0)) {
      newErrors.dueDate = "La fecha de entrega no puede ser en el pasado";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const newTask = createTask(
      title.trim(), 
      category, 
      priority, 
      dueDate || null,
      description.trim()
    );
    
    addTask(newTask);
    
    // Reset form
    setTitle("");
    setDescription("");
    setDueDate("");
    setCategory("General");
    setPriority("normal");
    setIsExpanded(false);
    setErrors({});
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getQuickDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="task-form-container">
      <form className={`task-form ${isExpanded ? "expanded" : ""}`} onSubmit={handleSubmit}>
        <div className="form-main">
          <div className="input-group">
            <input
              type="text"
              className={`task-input ${errors.title ? "error" : ""}`}
              placeholder="¿Qué necesitas hacer?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>
          
          <button type="submit" className="submit-btn" disabled={!title.trim()}>
            ➕ Agregar Tarea
          </button>
        </div>

        <div className="form-toggle">
          <button
            type="button"
            className="expand-btn"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "🔼 Menos opciones" : "🔽 Más opciones"}
          </button>
        </div>

        {isExpanded && (
          <div className="form-expanded">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">📂 Categoría</label>
                <select 
                  className="form-select"
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(({ value, icon }) => (
                    <option key={value} value={value}>
                      {icon} {value}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">⚡ Prioridad</label>
                <select 
                  className="form-select"
                  value={priority} 
                  onChange={(e) => setPriority(e.target.value)}
                >
                  {priorities.map(({ value, label, icon }) => (
                    <option key={value} value={value}>
                      {icon} {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">📅 Fecha de entrega</label>
              <div className="date-input-group">
                <input
                  type="date"
                  className={`form-input ${errors.dueDate ? "error" : ""}`}
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  min={getMinDate()}
                />
                <div className="quick-dates">
                  <button
                    type="button"
                    className="quick-date-btn"
                    onClick={() => setDueDate(getQuickDate(1))}
                  >
                    Mañana
                  </button>
                  <button
                    type="button"
                    className="quick-date-btn"
                    onClick={() => setDueDate(getQuickDate(7))}
                  >
                    1 semana
                  </button>
                  <button
                    type="button"
                    className="quick-date-btn"
                    onClick={() => setDueDate("")}
                  >
                    Sin fecha
                  </button>
                </div>
              </div>
              {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">📝 Descripción (opcional)</label>
              <textarea
                className="form-textarea"
                placeholder="Agregar más detalles..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows={3}
              />
              <div className="char-count">{description.length}/500</div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default TaskForm;