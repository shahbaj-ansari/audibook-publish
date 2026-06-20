import { useEffect, useMemo, useCallback } from 'react';
import { useAudioBookDetailState, useAudioBookDetailDispatch } from '../context/AudioBookDetailContext';
import { audioBookService } from '../services/audioBookService';

export function useAudioBookDetail(bookId) {
  const state = useAudioBookDetailState();
  const dispatch = useAudioBookDetailDispatch();
  const { book, loading, error, episodeFilters } = state;

  useEffect(() => {
    if (!bookId) return;
    let cancelled = false;
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    audioBookService.getById(bookId)
      .then(data => {
        if (!cancelled) {
          dispatch({ type: 'SET_BOOK', payload: data });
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
  }, [bookId, dispatch]);

  const filteredEpisodes = useMemo(() => {
    if (!book) return [];
    return book.episodeList.filter(ep => {
      if (episodeFilters.status && ep.status !== episodeFilters.status) return false;
      if (episodeFilters.dateFrom && ep.createdAt < episodeFilters.dateFrom) return false;
      if (episodeFilters.dateTo && ep.createdAt > episodeFilters.dateTo) return false;
      return true;
    });
  }, [book, episodeFilters.status, episodeFilters.dateFrom, episodeFilters.dateTo]);

  const onBookStatusChange = useCallback((newStatus) => {
    dispatch({ type: 'UPDATE_BOOK_STATUS', payload: newStatus });
    if (book) {
      const toSave = newStatus === 'PUBLISHED'
        ? { ...book, status: newStatus, episodeList: book.episodeList.map(ep => ({ ...ep, status: 'PUBLISHED' })) }
        : { ...book, status: newStatus };
      audioBookService.updateBook(toSave).catch(() => {});
    }
  }, [dispatch, book]);

  const onEpisodeStatusChange = useCallback((episodeId, newStatus) => {
    dispatch({ type: 'UPDATE_EPISODE_STATUS', payload: { episodeId, newStatus } });
    if (book) {
      const updatedEpisode = book.episodeList.find(ep => ep.id === episodeId);
      if (updatedEpisode) {
        audioBookService.updateEpisode(book.id, { ...updatedEpisode, status: newStatus }).catch(() => {});
      }
    }
  }, [dispatch, book]);

  const onEpisodeFilterChange = useCallback((field, value) => {
    dispatch({ type: 'SET_EPISODE_FILTER', payload: { field, value } });
  }, [dispatch]);

  const onResetEpisodeFilters = useCallback(() => {
    dispatch({ type: 'RESET_EPISODE_FILTERS' });
  }, [dispatch]);

  return {
    book,
    loading,
    error,
    episodeFilters,
    filteredEpisodes,
    onBookStatusChange,
    onEpisodeStatusChange,
    onEpisodeFilterChange,
    onResetEpisodeFilters,
  };
}
