import { useState } from "react";

export default function Form({ handelItems }) {
  const [descriptionValue, setDescriptionValue] = useState("");
  const [selectedQuntity, setSelectedQuntity] = useState(1);

  function handelSubmit(e) {
    e.preventDefault();
    if (!descriptionValue) return false;

    const newItem = {
      id: Date.now(),
      description: descriptionValue,
      quantity: selectedQuntity,
      packed: false,
    };

    handelItems(newItem);

    setDescriptionValue("");
    setSelectedQuntity(1);
  }
  return (
    <form className="add-form" onSubmit={handelSubmit}>
      <h3>What do you need for your 😍 trip?</h3>
      <select
        value={selectedQuntity}
        onChange={(e) => setSelectedQuntity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={descriptionValue}
        onChange={(e) => setDescriptionValue(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
