import { ALL_EPISODE_STATUSES } from '../../constants/statuses';
import './EpisodeFilters.css';

export default function EpisodeFilters({ filters, onFilterChange, onReset }) {
  const hasActiveFilters = filters.status || filters.dateFrom || filters.dateTo;

  return (
    <div className="ep-filters">
      <div className="ep-filters__row">
        <div className="ep-filters__field">
          <label className="ep-filters__label">Status</label>
          <select
            className="ep-filters__select"
            value={filters.status}
            onChange={e => onFilterChange('status', e.target.value)}
          >
            <option value="">All statuses</option>
            {ALL_EPISODE_STATUSES.map(s => (
              <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        <div className="ep-filters__field">
          <label className="ep-filters__label">Created From</label>
          <input
            className="ep-filters__input"
            type="date"
            value={filters.dateFrom}
            onChange={e => onFilterChange('dateFrom', e.target.value)}
          />
        </div>

        <div className="ep-filters__field">
          <label className="ep-filters__label">Created To</label>
          <input
            className="ep-filters__input"
            type="date"
            value={filters.dateTo}
            onChange={e => onFilterChange('dateTo', e.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <button className="ep-filters__reset" onClick={onReset}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
