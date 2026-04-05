import { useState } from "react";

function HabitItem({ habit, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(habit.name);

  function handleEdit() {
    if (editValue.trim() === "") return;
    onEdit(habit.id, editValue.trim());
    setIsEditing(false);
  }

  return (
    <li className={`habit-item ${habit.done ? "done" : ""}`}>
      {isEditing ? (
        <div className="edit-area">
          <input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleEdit()}
          />
          <button onClick={handleEdit}>✅</button>
          <button onClick={() => setIsEditing(false)}>❌</button>
        </div>
      ) : (
        <div className="item-content">
          <input
            type="checkbox"
            checked={habit.done}
            onChange={() => onToggle(habit.id)}
          />
          <span className="habit-name">{habit.name}</span>
          <button onClick={() => setIsEditing(true)}>✏️</button>
          <button onClick={() => onDelete(habit.id)}>🗑️</button>
        </div>
      )}
    </li>
  );
}

export default HabitItem;