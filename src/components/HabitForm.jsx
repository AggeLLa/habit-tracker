import { useState } from "react";

function HabitForm({ onAdd }) {
  const [value, setValue] = useState("");

  function handleSubmit() {
    if (value.trim() === "") return;
    onAdd(value.trim());
    setValue("");
  }

  return (
    <div className="habit-form">
      <input
        type="text"
        placeholder="Новая привычка..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <button onClick={handleSubmit}>Добавить</button>
    </div>
  );
}

export default HabitForm;