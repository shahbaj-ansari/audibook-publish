import { memo } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '../StatusBadge/StatusBadge';
import StatusSelector from '../StatusSelector/StatusSelector';
import { VALID_BOOK_TRANSITIONS } from '../../constants/statuses';
import './AudioBook.css';

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function AudioBook({ item, onStatusChange, isSelected, onSelect }) {
  const navigate = useNavigate();

  if (!item) return null;

  const transitions = VALID_BOOK_TRANSITIONS[item.status] || [];

  return (
    <div className={`audiobook-card${isSelected ? ' audiobook-card--selected' : ''}`}>

      {/* Native checkbox — no wrapper div needed */}
      <input
        type="checkbox"
        className="audiobook-card__checkbox"
        checked={!!isSelected}
        onChange={() => onSelect?.(item.id)}
        aria-label={`Select ${item.name}`}
      />

      {/* Native button for the navigable content area */}
      <button
        type="button"
        className="audiobook-card__body"
        onClick={() => navigate(`/detail?id=${item.id}`)}
      >
        <div className="audiobook-card__header">
          <h3 className="audiobook-card__title">{item.name}</h3>
          <StatusBadge status={item.status} />
        </div>

        <div className="audiobook-card__meta">
          <span className="audiobook-card__meta-item">
            <span className="audiobook-card__meta-icon">🎧</span>
            {item.episodeList.length} episodes
          </span>
          <span className="audiobook-card__meta-item">
            <span className="audiobook-card__meta-icon">⏱</span>
            {formatDuration(item.totalDuration)}
          </span>
          <span className="audiobook-card__meta-item">
            <span className="audiobook-card__meta-icon">📅</span>
            {formatDate(item.createdAt)}
          </span>
        </div>
      </button>

      {/* Status selector lives outside the nav button — no propagation needed */}
      <label className="audiobook-card__footer">
        <span className="audiobook-card__status-label">Change Status:</span>
        <StatusSelector
          currentStatus={item.status}
          allowedTransitions={transitions}
          onChange={(newStatus) => onStatusChange?.(item.id, newStatus)}
          size="sm"
        />
      </label>

    </div>
  );
}

AudioBook.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    totalDuration: PropTypes.number.isRequired,
    status: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    episodeList: PropTypes.array.isRequired,
  }),
  onStatusChange: PropTypes.func,
  isSelected: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default memo(AudioBook);
