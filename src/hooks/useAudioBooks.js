import { useEffect, useMemo, useCallback } from 'react';
import { useAudioBooksState, useAudioBooksDispatch } from '../context/AudioBooksContext';
import { audioBookService } from '../services/audioBookService';
import { VALID_BOOK_TRANSITIONS } from '../constants/statuses';
import { useDebounce } from './useDebounce';

export function useAudioBooks() {
  const state = useAudioBooksState();
  const dispatch = useAudioBooksDispatch();
  const { items, loading, error, filters, pagination, selectedIds, bulkPublishing, bulkError } = state;

  const debouncedName = useDebounce(filters.name, 300);

  // Load all books once on mount
  useEffect(() => {
    let cancelled = false;
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    audioBookService.getAll()
      .then(({ items: data }) => {
        if (!cancelled) {
          dispatch({ type: 'SET_ITEMS', payload: data });
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      })
      .catch(err => {
        if (!cancelled) {
          dispatch({ type: 'SET_ERROR', payload: err.message });
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      });
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter(book => {
      if (filters.status && book.status !== filters.status) return false;
      if (debouncedName && !book.name.toLowerCase().includes(debouncedName.toLowerCase())) return false;
      if (filters.dateFrom && book.createdAt < filters.dateFrom) return false;
      if (filters.dateTo && book.createdAt > filters.dateTo) return false;
      return true;
    });
  }, [items, filters.status, debouncedName, filters.dateFrom, filters.dateTo]);

  const paginatedItems = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.pageSize;
    return filteredItems.slice(start, start + pagination.pageSize);
  }, [filteredItems, pagination.currentPage, pagination.pageSize]);

  // --- Selection derived values ---

  // IDs of selected books that can actually be published
  const publishableSelectedIds = useMemo(() => {
    const itemMap = new Map(items.map(b => [b.id, b]));
    return Array.from(selectedIds).filter(id => {
      const book = itemMap.get(id);
      return book && (VALID_BOOK_TRANSITIONS[book.status] || []).includes('PUBLISHED');
    });
  }, [selectedIds, items]);

  const isPageFullySelected = useMemo(
    () => paginatedItems.length > 0 && paginatedItems.every(b => selectedIds.has(b.id)),
    [paginatedItems, selectedIds]
  );

  const isPagePartiallySelected = useMemo(
    () => !isPageFullySelected && paginatedItems.some(b => selectedIds.has(b.id)),
    [paginatedItems, selectedIds, isPageFullySelected]
  );

  const isAllFilteredSelected = useMemo(
    () => filteredItems.length > 0 && filteredItems.every(b => selectedIds.has(b.id)),
    [filteredItems, selectedIds]
  );

  // --- Callbacks ---

  const onPageChange = useCallback((page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  }, [dispatch]);

  const onSizeChange = useCallback((size) => {
    dispatch({ type: 'SET_PAGE_SIZE', payload: size });
  }, [dispatch]);

  const onFilterChange = useCallback((field, value) => {
    dispatch({ type: 'SET_FILTER', payload: { field, value } });
  }, [dispatch]);

  const onResetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, [dispatch]);

  const onBookStatusChange = useCallback((bookId, newStatus) => {
    dispatch({ type: 'UPDATE_BOOK_STATUS', payload: { bookId, newStatus } });
    const updatedBook = items.find(b => b.id === bookId);
    if (updatedBook) {
      const toSave = newStatus === 'PUBLISHED'
        ? { ...updatedBook, status: newStatus, episodeList: updatedBook.episodeList.map(ep => ({ ...ep, status: 'PUBLISHED' })) }
        : { ...updatedBook, status: newStatus };
      audioBookService.updateBook(toSave).catch(() => {});
    }
  }, [dispatch, items]);

  // --- Selection callbacks ---

  const onToggleSelectItem = useCallback((id) => {
    dispatch({ type: 'TOGGLE_SELECT_ITEM', payload: { id } });
  }, [dispatch]);

  const onToggleSelectPage = useCallback(() => {
    dispatch({ type: 'TOGGLE_SELECT_PAGE', payload: { pageIds: paginatedItems.map(b => b.id) } });
  }, [dispatch, paginatedItems]);

  const onSelectAllFiltered = useCallback(() => {
    dispatch({ type: 'SELECT_ALL_FILTERED', payload: { filteredIds: filteredItems.map(b => b.id) } });
  }, [dispatch, filteredItems]);

  const onClearSelection = useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTION' });
  }, [dispatch]);

  // --- Bulk publish (no optimistic update — wait for confirmation) ---

  const onBulkPublish = useCallback(async () => {
    if (publishableSelectedIds.length === 0) return;
    dispatch({ type: 'SET_BULK_PUBLISHING', payload: true });
    dispatch({ type: 'SET_BULK_ERROR', payload: null });
    try {
      await audioBookService.bulkPublish(publishableSelectedIds);
      dispatch({ type: 'BULK_PUBLISH_SUCCESS', payload: { bookIds: publishableSelectedIds } });
    } catch (err) {
      dispatch({ type: 'SET_BULK_ERROR', payload: err.message });
      dispatch({ type: 'SET_BULK_PUBLISHING', payload: false });
    }
  }, [dispatch, publishableSelectedIds]);

  return {
    items: paginatedItems,
    loading,
    error,
    filters,
    pagination: {
      currentPage: pagination.currentPage,
      total: filteredItems.length,
      pageSize: pagination.pageSize,
      sizeOptions: pagination.sizeOptions,
      onChange: onPageChange,
      onSizeChange,
    },
    onFilterChange,
    onResetFilters,
    onBookStatusChange,
    // selection
    selectedIds,
    publishableSelectedIds,
    isPageFullySelected,
    isPagePartiallySelected,
    isAllFilteredSelected,
    filteredTotal: filteredItems.length,
    onToggleSelectItem,
    onToggleSelectPage,
    onSelectAllFiltered,
    onClearSelection,
    // bulk
    bulkPublishing,
    bulkError,
    onBulkPublish,
  };
}
