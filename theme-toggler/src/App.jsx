import { useEffect, useState } from "react";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/theme.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  
  return (
    <div className="container">
      <h1>{theme.toUpperCase()} MODE</h1>

      <ThemeToggle theme={theme} setTheme={setTheme} />
    </div>
  );
}

export default App;
