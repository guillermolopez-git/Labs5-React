import React, { useState, useEffect } from "react";

const Layout = ({ children }) => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      setDark(saved === "dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const toggleTheme = () => {
    setDark(!dark);
  };

  return (
    <div className={`layout ${dark ? "dark" : ""}`}>
      <header>
        <div className="header-content">
          <h1 className="app-title">TaskMaster</h1>
          <button className="theme-toggle" onClick={toggleTheme}>
            {dark ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
        </div>
      </header>
      
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;