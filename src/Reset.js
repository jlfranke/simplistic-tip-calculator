export function Reset({ cost, onReset }) {
  if (cost === 0) return null;
  return <button onClick={onReset}>Reset</button>;
}
