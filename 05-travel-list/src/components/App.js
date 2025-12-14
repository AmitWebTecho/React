import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";
// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "Charger", quantity: 12, packed: false },
// ];

export default function App() {
  const [initialItems, setItems] = useState([]);

  function handelItems(item) {
    setItems((initialItems) => [...initialItems, item]);
  }

  function handelMarkUnmark(id) {
    setItems((initialItems) =>
      initialItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
    //initialItems.map(item => item.id === id ? {...item, item.packed = !value} : {...item} );
  }

  function handelDeleteItem(id) {
    setItems((initialItems) => initialItems.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <Logo />
      <Form handelItems={handelItems} />
      <PackingList
        initialItems={initialItems}
        handelMarkUnmark={handelMarkUnmark}
        handelDeleteItem={handelDeleteItem}
        setItems={setItems}
      />
      <Stats initialItems={initialItems} />
    </div>
  );
}
