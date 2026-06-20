import { cloneElement, useRef } from 'react';
import PropTypes from 'prop-types';
import Pagination from '../Pagination/Pagination';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import './AudioBookListing.css';

function AudioBookListing({
  items,
  loading,
  error,
  pagination,
  audioBookEl,
  onStatusChange,
  onRetry,
  selectedIds,
  onToggleSelectItem,
  onToggleSelectPage,
  isPageFullySelected,
  isPagePartiallySelected,
}) {
  const masterCheckboxRef = useRef(null);

  // Drive the indeterminate state imperatively — no HTML attribute for it
  if (masterCheckboxRef.current) {
    masterCheckboxRef.current.indeterminate = isPagePartiallySelected;
  }

  if (loading) return <LoadingSpinner message="Loading audiobooks..." />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;

  return (
    <div className="ab-listing">
      {items.length === 0 ? (
        <div className="ab-listing__empty">
          <p>No audiobooks match your filters.</p>
        </div>
      ) : (
        <>
          <div className="ab-listing__header">
            <label className="ab-listing__select-all">
              <input
                type="checkbox"
                ref={masterCheckboxRef}
                checked={isPageFullySelected}
                onChange={onToggleSelectPage}
                aria-label="Select all on this page"
              />
              <span className="ab-listing__select-all-label">
                {selectedIds.size > 0
                  ? `${selectedIds.size} selected`
                  : 'Select all on page'}
              </span>
            </label>
          </div>

          <div className="ab-listing__grid">
            {items.map(item =>
              cloneElement(audioBookEl, {
                key: item.id,
                item,
                onStatusChange,
                isSelected: selectedIds.has(item.id),
                onSelect: onToggleSelectItem,
              })
            )}
          </div>

          <Pagination {...pagination} />
        </>
      )}
    </div>
  );
}

AudioBookListing.propTypes = {
  items: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  pagination: PropTypes.shape({
    currentPage: PropTypes.number.isRequired,
    total: PropTypes.number.isRequired,
    pageSize: PropTypes.number.isRequired,
    onChange: PropTypes.func.isRequired,
    onSizeChange: PropTypes.func.isRequired,
    sizeOptions: PropTypes.arrayOf(PropTypes.number).isRequired,
  }).isRequired,
  audioBookEl: PropTypes.element.isRequired,
  onStatusChange: PropTypes.func,
  onRetry: PropTypes.func,
  selectedIds: PropTypes.instanceOf(Set).isRequired,
  onToggleSelectItem: PropTypes.func.isRequired,
  onToggleSelectPage: PropTypes.func.isRequired,
  isPageFullySelected: PropTypes.bool.isRequired,
  isPagePartiallySelected: PropTypes.bool.isRequired,
};

export default AudioBookListing;
