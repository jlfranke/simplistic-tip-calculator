export function BillInput({ cost, onCostChange }) {
  return (
    <div>
      <label>How much was the bill?</label>
      <input
        type="number"
        min="0"
        value={cost}
        onChange={(e) => onCostChange(Number(e.target.value))}
      />
    </div>
  );
}
