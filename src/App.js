// ====== App.js - Aplicación completa con todas las funcionalidades ======
import React, { useState, useMemo } from "react";
import Layout from "./components/Layout";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskCard from "./components/TaskCard";
import { useTasks } from "./hooks/useTasks";

const App = () => {
  const { tasks, addTask, removeTask, toggleTask, updateTask, clearCompleted, getFilteredTasks, taskStats } = useTasks();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("createdAt");

  // Obtener tareas filtradas y ordenadas
  const filteredTasks = useMemo(() => {
    return getFilteredTasks(filter, search, sort);
  }, [tasks, filter, search, sort, getFilteredTasks]);

  // Funciones de utilidad
  const handleClearCompleted = () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar todas las tareas completadas?")) {
      clearCompleted();
    }
  };

  const exportTasks = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `tasks_backup_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importTasks = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedTasks = JSON.parse(e.target.result);
          if (Array.isArray(importedTasks)) {
            const confirmImport = window.confirm(
              `¿Quieres importar ${importedTasks.length} tareas? Esto se agregará a tus tareas existentes.`
            );
            if (confirmImport) {
              importedTasks.forEach(task => {
                if (task.title) {
                  addTask({
                    ...task,
                    id: Date.now() + Math.random().toString(36).substr(2, 9)
                  });
                }
              });
            }
          }
        } catch (error) {
          alert("Error al importar las tareas. Asegúrate de que el archivo sea válido.");
        }
      };
      reader.readAsText(file);
    }
  };

  // Estadísticas calculadas
  const completionRate = taskStats.all > 0 ? Math.round((taskStats.completed / taskStats.all) * 100) : 0;
  const overdueCount = taskStats.overdue;
  const todayCount = taskStats.today;

  return (
    <Layout>
      {/* Header con estadísticas */}
      <div className="app-header">
        <div className="title">
          <h1>📋 Gestión de Tareas Avanzada</h1>
          <p>Organiza tu día de manera eficiente y productiva</p>
        </div>

        {/* Estadísticas generales */}
        {tasks.length > 0 && (
          <div className="stats-overview">
            <div className="stat-card">
              <div className="stat-number">{taskStats.all}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{taskStats.pending}</div>
              <div className="stat-label">Pendientes</div>
            </div>
            <div className="stat-card success">
              <div className="stat-number">{taskStats.completed}</div>
              <div className="stat-label">Completadas</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{completionRate}%</div>
              <div className="stat-label">Progreso</div>
            </div>
          </div>
        )}

        {/* Alertas importantes */}
        {overdueCount > 0 && (
          <div className="alert alert-danger">
            ⚠️ <strong>Atención:</strong> Tienes {overdueCount} tarea{overdueCount > 1 ? 's' : ''} vencida{overdueCount > 1 ? 's' : ''}
          </div>
        )}
        
        {todayCount > 0 && (
          <div className="alert alert-warning">
            📅 <strong>Hoy:</strong> {todayCount} tarea{todayCount > 1 ? 's' : ''} para completar
          </div>
        )}
      </div>

      {/* Formulario para agregar tareas */}
      <TaskForm addTask={addTask} />
      
      {/* Barra de filtros y búsqueda */}
      <FilterBar 
        setFilter={setFilter} 
        setSearch={setSearch} 
        setSort={setSort}
        currentFilter={filter}
        taskCounts={taskStats}
      />

      {/* Lista de tareas */}
      <div className="task-list-container">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>
              {search.trim() ? "No se encontraron tareas" : 
               filter === "all" ? "¡Comienza agregando tu primera tarea!" :
               filter === "completed" ? "No hay tareas completadas" :
               filter === "pending" ? "¡Genial! No tienes tareas pendientes" :
               filter === "overdue" ? "No tienes tareas vencidas" :
               filter === "today" ? "No hay tareas para hoy" :
               "No hay tareas con alta prioridad"}
            </h3>
            <p>
              {search.trim() ? "Intenta cambiar los términos de búsqueda o filtros" :
               filter === "all" ? "Organiza tu día creando tu primera tarea" :
               "Cambia el filtro para ver otras tareas"}
            </p>
          </div>
        ) : (
          <>
            {/* Información de resultados */}
            <div className="results-info">
              <span className="results-count">
                Mostrando {filteredTasks.length} de {tasks.length} tareas
              </span>
              {search.trim() && (
                <span className="search-term">
                  para "<strong>{search}</strong>"
                </span>
              )}
            </div>

            {/* Lista de tareas */}
            <div className="task-list">
              {filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  toggleTask={toggleTask}
                  removeTask={removeTask}
                  updateTask={updateTask}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Acciones masivas */}
      {tasks.length > 0 && (
        <div className="bulk-actions">
          <div className="bulk-actions-left">
            <button 
              className="bulk-btn secondary"
              onClick={exportTasks}
              title="Exportar todas las tareas"
            >
              📥 Exportar Tareas
            </button>
            
            <label className="bulk-btn secondary import-btn">
              📤 Importar Tareas
              <input
                type="file"
                accept=".json"
                onChange={importTasks}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <div className="bulk-actions-right">
            {taskStats.completed > 0 && (
              <button 
                className="bulk-btn danger"
                onClick={handleClearCompleted}
                title={`Eliminar ${taskStats.completed} tareas completadas`}
              >
                🗑️ Limpiar Completadas ({taskStats.completed})
              </button>
            )}
          </div>
        </div>
      )}

      {/* Footer con información adicional */}
      {tasks.length > 0 && (
        <div className="app-footer-stats">
          <div className="footer-stat">
            <span className="stat-icon">📊</span>
            <span>Productividad: {completionRate}%</span>
          </div>
          <div className="footer-stat">
            <span className="stat-icon">🕒</span>
            <span>Creado: {new Date().toLocaleDateString()}</span>
          </div>
          <div className="footer-stat">
            <span className="stat-icon">💾</span>
            <span>Guardado automáticamente</span>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;