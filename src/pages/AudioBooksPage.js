import AudioBookListing from '../components/AudioBookListing/AudioBookListing';
import AudioBookFilters from '../components/AudioBookFilters/AudioBookFilters';
import AudioBook from '../components/AudioBook/AudioBook';
import BulkPublishToolbar from '../components/BulkPublishToolbar/BulkPublishToolbar';
import { useAudioBooks } from '../hooks/useAudioBooks';
import './AudioBooksPage.css';

export default function AudioBooksPage() {
  const {
    items,
    loading,
    error,
    filters,
    pagination,
    onFilterChange,
    onResetFilters,
    onBookStatusChange,
    selectedIds,
    publishableSelectedIds,
    isPageFullySelected,
    isPagePartiallySelected,
    isAllFilteredSelected,
    filteredTotal,
    onToggleSelectItem,
    onToggleSelectPage,
    onSelectAllFiltered,
    onClearSelection,
    bulkPublishing,
    bulkError,
    onBulkPublish,
  } = useAudioBooks();

  return (
    <div className="ab-page">
      <div className="ab-page__header">
        <h1 className="ab-page__title">Audiobooks</h1>
        <p className="ab-page__subtitle">
          {pagination.total} {pagination.total === 1 ? 'book' : 'books'} found
        </p>
      </div>

      <BulkPublishToolbar
        selectedCount={selectedIds.size}
        publishableCount={publishableSelectedIds.length}
        filteredTotal={filteredTotal}
        pageSize={pagination.pageSize}
        isPageFullySelected={isPageFullySelected}
        isAllFilteredSelected={isAllFilteredSelected}
        bulkPublishing={bulkPublishing}
        bulkError={bulkError}
        onBulkPublish={onBulkPublish}
        onClearSelection={onClearSelection}
        onSelectAllFiltered={onSelectAllFiltered}
      />

      <AudioBookFilters
        filters={filters}
        onFilterChange={onFilterChange}
        onReset={onResetFilters}
      />

      <AudioBookListing
        items={items}
        loading={loading}
        error={error}
        pagination={pagination}
        audioBookEl={<AudioBook />}
        onStatusChange={onBookStatusChange}
        selectedIds={selectedIds}
        onToggleSelectItem={onToggleSelectItem}
        onToggleSelectPage={onToggleSelectPage}
        isPageFullySelected={isPageFullySelected}
        isPagePartiallySelected={isPagePartiallySelected}
      />
    </div>
  );
}
