import { ALL_BOOK_STATUSES } from '../../constants/statuses';
import './AudioBookFilters.css';

export default function AudioBookFilters({ filters, onFilterChange, onReset }) {
  const hasActiveFilters = filters.status || filters.name || filters.dateFrom || filters.dateTo;

  return (
    <div className="ab-filters">
      <div className="ab-filters__row">
        <div className="ab-filters__field">
          <label className="ab-filters__label">Name</label>
          <input
            className="ab-filters__input"
            type="text"
            placeholder="Search by name..."
            value={filters.name}
            onChange={e => onFilterChange('name', e.target.value)}
          />
        </div>

        <div className="ab-filters__field">
          <label className="ab-filters__label">Status</label>
          <select
            className="ab-filters__select"
            value={filters.status}
            onChange={e => onFilterChange('status', e.target.value)}
          >
            <option value="">All statuses</option>
            {ALL_BOOK_STATUSES.map(s => (
              <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        <div className="ab-filters__field">
          <label className="ab-filters__label">Created From</label>
          <input
            className="ab-filters__input"
            type="date"
            value={filters.dateFrom}
            onChange={e => onFilterChange('dateFrom', e.target.value)}
          />
        </div>

        <div className="ab-filters__field">
          <label className="ab-filters__label">Created To</label>
          <input
            className="ab-filters__input"
            type="date"
            value={filters.dateTo}
            onChange={e => onFilterChange('dateTo', e.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <button className="ab-filters__reset" onClick={onReset}>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
