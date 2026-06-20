import { useState, useCallback } from 'react';
import StatusBadge from '../StatusBadge/StatusBadge';
import StatusSelector from '../StatusSelector/StatusSelector';
import { VALID_EPISODE_TRANSITIONS } from '../../constants/statuses';
import './EpisodeList.css';

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function EpisodeRow({ episode, onStatusChange }) {
  const [pendingStatus, setPendingStatus] = useState(episode.status);
  const [saving, setSaving] = useState(false);

  const isDirty = pendingStatus !== episode.status;

  const handleSave = useCallback(async () => {
    setSaving(true);
    await onStatusChange(episode.id, pendingStatus);
    setSaving(false);
  }, [episode.id, pendingStatus, onStatusChange]);

  // Sync pendingStatus when episode.status changes externally (e.g. cascade publish)
  const syncedStatus = episode.status;
  if (!isDirty && pendingStatus !== syncedStatus) {
    setPendingStatus(syncedStatus);
  }

  return (
    <tr className="ep-list__row">
      <td className="ep-list__cell ep-list__cell--id">#{episode.id}</td>
      <td className="ep-list__cell">{episode.title || `Episode ${episode.id}`}</td>
      <td className="ep-list__cell">{formatDuration(episode.duration)}</td>
      <td className="ep-list__cell">{formatDate(episode.createdAt)}</td>
      <td className="ep-list__cell">
        <StatusBadge status={episode.status} />
      </td>
      <td className="ep-list__cell ep-list__cell--actions">
        <StatusSelector
          currentStatus={pendingStatus}
          allowedTransitions={VALID_EPISODE_TRANSITIONS[pendingStatus] || []}
          onChange={setPendingStatus}
          size="sm"
        />
        {isDirty && (
          <button
            className="ep-list__save-btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
        )}
      </td>
    </tr>
  );
}

export default function EpisodeList({ episodes, onEpisodeStatusChange }) {
  if (episodes.length === 0) {
    return (
      <div className="ep-list__empty">No episodes match the current filters.</div>
    );
  }

  return (
    <div className="ep-list__wrapper">
      <table className="ep-list">
        <thead>
          <tr>
            <th className="ep-list__th">#</th>
            <th className="ep-list__th">Title</th>
            <th className="ep-list__th">Duration</th>
            <th className="ep-list__th">Created</th>
            <th className="ep-list__th">Status</th>
            <th className="ep-list__th">Change Status</th>
          </tr>
        </thead>
        <tbody>
          {episodes.map(ep => (
            <EpisodeRow
              key={ep.id}
              episode={ep}
              onStatusChange={onEpisodeStatusChange}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
