export default function Stats({ initialItems }) {
  if (!initialItems.length)
    return (
      <p className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );
  const packedCount = initialItems.filter((item) => item.packed).length;
  const percentage = Math.round((packedCount / initialItems.length) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything! Raedy to go ✈️ "
          : `💼 You have ${initialItems.length} items on your list, and you already
          packed ${packedCount} (${percentage})%.`}
      </em>
    </footer>
  );
}
