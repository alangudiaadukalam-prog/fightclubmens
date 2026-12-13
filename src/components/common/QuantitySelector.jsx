export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="qty-stepper" role="group" aria-label="Choose Quantity">
      <button
        type="button"
        className="qty-step-btn"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        -
      </button>
      <span className="qty-step-value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="qty-step-btn"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}
