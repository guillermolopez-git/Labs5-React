import React, { useState } from "react";

const TaskCard = ({ task, toggleTask, removeTask, updateTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description || "",
    category: task.category,
    priority: task.priority,
    dueDate: task.dueDate || ""
  });

  const priorities = {
    low: { label: "Baja", icon: "🟢", color: "#10b981" },
    normal: { label: "Normal", icon: "🟡", color: "#f59e0b" },
    high: { label: "Alta", icon: "🔴", color: "#ef4444" },
    urgent: { label: "Urgente", icon: "🚨", color: "#dc2626" }
  };

  const categories = {
    General: { icon: "📋", color: "#6366f1" },
    Trabajo: { icon: "💼", color: "#f59e0b" },
    Estudio: { icon: "📚", color: "#10b981" },
    Personal: { icon: "👤", color: "#ef4444" },
    Salud: { icon: "🏥", color: "#8b5cf6" },
    Hogar: { icon: "🏠", color: "#06b6d4" },
    Finanzas: { icon: "💰", color: "#84cc16" }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Hoy";
    if (diffDays === 1) return "Mañana";
    if (diffDays === -1) return "Ayer";
    if (diffDays < 0) return `Hace ${Math.abs(diffDays)} días`;
    if (diffDays <= 7) return `En ${diffDays} días`;
    
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short"
    });
  };

  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    
    const dueDate = new Date(task.dueDate);
    const now = new Date();
    const diffTime = dueDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return "overdue";
    if (diffDays === 0) return "today";
    if (diffDays <= 2) return "soon";
    return "normal";
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      title: task.title,
      description: task.description || "",
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate || ""
    });
  };

  const handleSave = () => {
    if (editData.title.trim()) {
      updateTask(task.id, {
        ...editData,
        title: editData.title.trim(),
        description: editData.description.trim()
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      title: task.title,
      description: task.description || "",
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate || ""
    });
  };

  const priorityInfo = priorities[task.priority] || priorities.normal;
  const categoryInfo = categories[task.category] || categories.General;
  const dueDateStatus = getDueDateStatus();

  return (
    <div className={`task-card ${task.completed ? "completed" : ""} priority-${task.priority} ${dueDateStatus ? `due-${dueDateStatus}` : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <div className="task-content">
          {isEditing ? (
            <div className="task-edit-form">
              <input
                type="text"
                className="edit-input"
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
                placeholder="Título de la tarea"
              />
              <textarea
                className="edit-textarea"
                value={editData.description}
                onChange={(e) => setEditData({...editData, description: e.target.value})}
                placeholder="Descripción"
                rows={2}
              />
              <div className="edit-selects">
                <select
                  value={editData.category}
                  onChange={(e) => setEditData({...editData, category: e.target.value})}
                  className="edit-select"
                >
                  {Object.entries(categories).map(([key, {icon}]) => (
                    <option key={key} value={key}>{icon} {key}</option>
                  ))}
                </select>
                <select
                  value={editData.priority}
                  onChange={(e) => setEditData({...editData, priority: e.target.value})}
                  className="edit-select"
                >
                  {Object.entries(priorities).map(([key, {label, icon}]) => (
                    <option key={key} value={key}>{icon} {label}</option>
                  ))}
                </select>
                <input
                  type="date"
                  value={editData.dueDate}
                  onChange={(e) => setEditData({...editData, dueDate: e.target.value})}
                  className="edit-date"
                />
              </div>
            </div>
          ) : (
            <div className="task-info">
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <div className="task-badges">
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: priorityInfo.color }}
                    title={`Prioridad: ${priorityInfo.label}`}
                  >
                    {priorityInfo.icon}
                  </span>
                  <span 
                    className="category-badge"
                    style={{ backgroundColor: categoryInfo.color }}
                    title={`Categoría: ${task.category}`}
                  >
                    {categoryInfo.icon}
                  </span>
                </div>
              </div>
              
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
              
              <div className="task-meta">
                {task.dueDate && (
                  <span className={`due-date due-${dueDateStatus}`}>
                    📅 {formatDate(task.dueDate)}
                  </span>
                )}
                <span className="created-date" title={`Creado: ${new Date(task.createdAt).toLocaleString()}`}>
                  🕐 {new Date(task.createdAt).toLocaleDateString()}
                </span>
                {task.completedAt && (
                  <span className="completed-date" title={`Completado: ${new Date(task.completedAt).toLocaleString()}`}>
                    ✅ {new Date(task.completedAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              {(task.description || task.dueDate) && (
                <button
                  className="expand-btn"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? "🔼" : "🔽"} {isExpanded ? "Menos" : "Más"}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="task-actions">
          {isEditing ? (
            <>
              <button className="action-btn save-btn" onClick={handleSave} title="Guardar">
                ✓
              </button>
              <button className="action-btn cancel-btn" onClick={handleCancel} title="Cancelar">
                ✕
              </button>
            </>
          ) : (
            <>
              <button className="action-btn edit-btn" onClick={handleEdit} title="Editar">
                ✏️
              </button>
              <button className="action-btn delete-btn" onClick={() => removeTask(task.id)} title="Eliminar">
                🗑️
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;