import { useNavigate } from 'react-router-dom';
import StatusBadge from '../StatusBadge/StatusBadge';
import StatusSelector from '../StatusSelector/StatusSelector';
import { VALID_BOOK_TRANSITIONS } from '../../constants/statuses';
import './AudioBookDetail.css';

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export default function AudioBookDetail({ book, onStatusChange }) {
  const navigate = useNavigate();
  const transitions = VALID_BOOK_TRANSITIONS[book.status] || [];
  const publishedCount = book.episodeList.filter(e => e.status === 'PUBLISHED').length;

  return (
    <div className="ab-detail">
      <div className="ab-detail__breadcrumb">
        <button className="ab-detail__back" onClick={() => navigate('/audiobooks')}>
          ← Back to Audiobooks
        </button>
      </div>

      <div className="ab-detail__card">
        <div className="ab-detail__header">
          <div>
            <h1 className="ab-detail__title">{book.name}</h1>
            <p className="ab-detail__id">ID: {book.id}</p>
          </div>
          <StatusBadge status={book.status} />
        </div>

        <div className="ab-detail__stats">
          <div className="ab-detail__stat">
            <span className="ab-detail__stat-label">Total Duration</span>
            <span className="ab-detail__stat-value">{formatDuration(book.totalDuration)}</span>
          </div>
          <div className="ab-detail__stat">
            <span className="ab-detail__stat-label">Episodes</span>
            <span className="ab-detail__stat-value">{book.episodeList.length}</span>
          </div>
          <div className="ab-detail__stat">
            <span className="ab-detail__stat-label">Published Episodes</span>
            <span className="ab-detail__stat-value">
              {publishedCount} / {book.episodeList.length}
            </span>
          </div>
          <div className="ab-detail__stat">
            <span className="ab-detail__stat-label">Created At</span>
            <span className="ab-detail__stat-value">{formatDate(book.createdAt)}</span>
          </div>
        </div>

        <div className="ab-detail__actions">
          <label className="ab-detail__status-label">Change Book Status:</label>
          <StatusSelector
            currentStatus={book.status}
            allowedTransitions={transitions}
            onChange={onStatusChange}
            size="lg"
          />
          {transitions.includes('PUBLISHED') && (
            <span className="ab-detail__publish-hint">
              Setting to PUBLISHED will publish all episodes.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
