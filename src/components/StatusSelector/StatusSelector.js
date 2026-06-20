import './StatusSelector.css';

export default function StatusSelector({ currentStatus, allowedTransitions = [], onChange, disabled = false, size = 'md' }) {
  const options = [currentStatus, ...allowedTransitions.filter(s => s !== currentStatus)];

  return (
    <select
      className={`status-selector status-selector--${size}`}
      value={currentStatus}
      onChange={e => onChange(e.target.value)}
      disabled={disabled}
    >
      {options.map(s => (
        <option key={s} value={s}>
          {s.replace(/_/g, ' ')}
        </option>
      ))}
    </select>
  );
}
