import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import QuotesPage from "./pages/QuotesPage";
import "./App.css";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Читать 20 минут", done: false },
      { id: 2, name: "Пить воду 2л", done: false },
    ];
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  // useEffect — сохраняем привычки в LocalStorage
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // useEffect — применяем тему
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  function addHabit(name) {
    const newHabit = { id: Date.now(), name, done: false };
    setHabits([...habits, newHabit]);
  }

  function toggleHabit(id) {
    setHabits(habits.map((h) =>
      h.id === id ? { ...h, done: !h.done } : h
    ));
  }

  function deleteHabit(id) {
    setHabits(habits.filter((h) => h.id !== id));
  }

  function editHabit(id, newName) {
    setHabits(habits.map((h) =>
      h.id === id ? { ...h, name: newName } : h
    ));
  }

  return (
    <BrowserRouter>
      <div className="app">
        <div className="navbar">
          <h1>🎯 Трекер привычек</h1>
          <nav>
            <Link to="/">Привычки</Link>
            <Link to="/quotes">Цитаты</Link>
          </nav>
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Светлая" : "🌙 Тёмная"}
          </button>
        </div>

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                habits={habits}
                onAdd={addHabit}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
                onEdit={editHabit}
                search={search}
                onSearch={setSearch}
                filter={filter}
                onFilter={setFilter}
              />
            }
          />
          <Route path="/quotes" element={<QuotesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;