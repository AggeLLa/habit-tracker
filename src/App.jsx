import { useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [habits, setHabits] = useState([
    { id: 1, name: "Читать 20 минут", done: false },
    { id: 2, name: "Пить воду 2л", done: false },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  function addHabit(name) {
    const newHabit = {
      id: Date.now(),
      name: name,
      done: false,
    };
    setHabits([...habits, newHabit]);
  }

  function toggleHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  }

  function deleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function editHabit(id, newName) {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, name: newName } : habit
      )
    );
  }

  const visibleHabits = habits
    .filter((habit) => {
      if (filter === "done") return habit.done;
      if (filter === "notdone") return !habit.done;
      return true;
    })
    .filter((habit) =>
      habit.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="app">
      <h1>🎯 Трекер привычек</h1>

      <HabitForm onAdd={addHabit} />

      <SearchBar search={search} onSearch={setSearch} />

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Все ({habits.length})
        </button>
        <button
          className={filter === "notdone" ? "active" : ""}
          onClick={() => setFilter("notdone")}
        >
          Не выполнено
        </button>
        <button
          className={filter === "done" ? "active" : ""}
          onClick={() => setFilter("done")}
        >
          Выполнено
        </button>
      </div>

      <HabitList
        habits={visibleHabits}
        onToggle={toggleHabit}
        onDelete={deleteHabit}
        onEdit={editHabit}
      />

      {visibleHabits.length === 0 && (
        <p className="empty">Привычек не найдено 🤷</p>
      )}
    </div>
  );
}

export default App;