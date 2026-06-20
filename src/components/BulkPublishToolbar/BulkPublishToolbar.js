import PropTypes from 'prop-types';
import './BulkPublishToolbar.css';

export default function BulkPublishToolbar({
  selectedCount,
  publishableCount,
  filteredTotal,
  pageSize,
  isPageFullySelected,
  isAllFilteredSelected,
  bulkPublishing,
  bulkError,
  onBulkPublish,
  onClearSelection,
  onSelectAllFiltered,
}) {
  if (selectedCount === 0) return null;

  const skippedCount = selectedCount - publishableCount;
  const canPublish = publishableCount > 0 && !bulkPublishing;
  const showSelectAllBanner =
    isPageFullySelected && filteredTotal > pageSize && !isAllFilteredSelected;

  return (
    <div className="bp-toolbar">
      <div className="bp-toolbar__left">
        <span className="bp-toolbar__count">
          <strong>{selectedCount}</strong> selected
          {publishableCount < selectedCount && (
            <span className="bp-toolbar__eligible">
              &nbsp;· {publishableCount} publishable
            </span>
          )}
        </span>

        {showSelectAllBanner && (
          <button
            type="button"
            className="bp-toolbar__select-all-btn"
            onClick={onSelectAllFiltered}
          >
            Select all {filteredTotal} results
          </button>
        )}

        {skippedCount > 0 && (
          <span className="bp-toolbar__skip-note">
            {skippedCount} already published or ineligible will be skipped
          </span>
        )}
      </div>

      <div className="bp-toolbar__right">
        {bulkError && (
          <span className="bp-toolbar__error" role="alert">
            {bulkError}
          </span>
        )}

        <button
          type="button"
          className="bp-toolbar__clear-btn"
          onClick={onClearSelection}
          disabled={bulkPublishing}
        >
          Clear
        </button>

        <button
          type="button"
          className="bp-toolbar__publish-btn"
          onClick={onBulkPublish}
          disabled={!canPublish}
        >
          {bulkPublishing
            ? 'Publishing…'
            : `Publish ${publishableCount} book${publishableCount !== 1 ? 's' : ''}`}
        </button>
      </div>
    </div>
  );
}

BulkPublishToolbar.propTypes = {
  selectedCount: PropTypes.number.isRequired,
  publishableCount: PropTypes.number.isRequired,
  filteredTotal: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired,
  isPageFullySelected: PropTypes.bool.isRequired,
  isAllFilteredSelected: PropTypes.bool.isRequired,
  bulkPublishing: PropTypes.bool.isRequired,
  bulkError: PropTypes.string,
  onBulkPublish: PropTypes.func.isRequired,
  onClearSelection: PropTypes.func.isRequired,
  onSelectAllFiltered: PropTypes.func.isRequired,
};
