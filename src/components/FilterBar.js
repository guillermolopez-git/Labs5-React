import React, { useState } from "react";

const FilterBar = ({ setFilter, setSearch, setSort, currentFilter = "all", taskCounts }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");

  const filters = [
    { key: "all", label: "Todas", icon: "📋", count: taskCounts?.all || 0 },
    { key: "pending", label: "Pendientes", icon: "⏳", count: taskCounts?.pending || 0 },
    { key: "completed", label: "Completadas", icon: "✅", count: taskCounts?.completed || 0 },
    { key: "overdue", label: "Vencidas", icon: "⚠️", count: taskCounts?.overdue || 0 },
    { key: "today", label: "Hoy", icon: "📅", count: taskCounts?.today || 0 },
    { key: "high-priority", label: "Alta Prioridad", icon: "🔴", count: taskCounts?.highPriority || 0 }
  ];

  const sortOptions = [
    { value: "createdAt", label: "Fecha de creación" },
    { value: "dueDate", label: "Fecha de entrega" },
    { value: "priority", label: "Prioridad" },
    { value: "title", label: "Título" },
    { value: "category", label: "Categoría" }
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearch(value);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
    setSort(value);
  };

  return (
    <div className="filter-bar">
      <div className="filter-section">
        <h3 className="filter-title">🔍 Filtros</h3>
        <div className="filter-buttons">
          {filters.map(({ key, label, icon, count }) => (
            <button
              key={key}
              className={`filter-btn ${currentFilter === key ? "active" : ""}`}
              onClick={() => setFilter(key)}
              title={`${label} (${count})`}
            >
              <span className="filter-icon">{icon}</span>
              <span className="filter-label">{label}</span>
              <span className="filter-count">{count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="search-sort-section">
        <div className="search-group">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar por título, descripción o categoría..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => {
                setSearchTerm("");
                setSearch("");
              }}
            >
              ✕
            </button>
          )}
        </div>

        <div className="sort-group">
          <label className="sort-label">📊 Ordenar por:</label>
          <select
            className="sort-select"
            value={sortBy}
            onChange={handleSortChange}
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;