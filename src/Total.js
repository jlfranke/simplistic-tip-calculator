export function Total({ cost, tip1, tip2 }) {
  if (cost === 0) return null;

  const tipTotal = ((cost * ((tip1 + tip2) / 100)) / 2).toFixed(2);
  const total = cost + tipTotal;

  return (
    <div>
      <b>
        <p>
          You pay ${total} (${cost} + ${tipTotal} tip)
        </p>
      </b>
    </div>
  );
}
