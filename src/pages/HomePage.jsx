import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";
import SearchBar from "../components/SearchBar";

function HomePage({ habits, onAdd, onToggle, onDelete, onEdit, search, onSearch, filter, onFilter }) {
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
    <div>
      <HabitForm onAdd={onAdd} />
      <SearchBar search={search} onSearch={onSearch} />

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => onFilter("all")}
        >
          Все ({habits.length})
        </button>
        <button
          className={filter === "notdone" ? "active" : ""}
          onClick={() => onFilter("notdone")}
        >
          Не выполнено
        </button>
        <button
          className={filter === "done" ? "active" : ""}
          onClick={() => onFilter("done")}
        >
          Выполнено
        </button>
      </div>

      <HabitList
        habits={visibleHabits}
        onToggle={onToggle}
        onDelete={onDelete}
        onEdit={onEdit}
      />

      {visibleHabits.length === 0 && (
        <p className="empty">Привычек не найдено 🤷</p>
      )}
    </div>
  );
}

export default HomePage;