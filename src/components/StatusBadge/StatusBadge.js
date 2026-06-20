import { STATUS_COLORS } from '../../constants/statuses';
import './StatusBadge.css';

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || { bg: '#f3f4f6', text: '#6b7280' };
  return (
    <span
      className="status-badge"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}
