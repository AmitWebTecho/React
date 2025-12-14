export default function Item({ item, handelMarkUnmark, handelDeleteItem }) {
  return (
    <li>
      <input
        type="checkbox"
        value={item.packed}
        onClick={() => handelMarkUnmark(item.id)}
      ></input>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => handelDeleteItem(item.id)}>❌</button>
    </li>
  );
}
