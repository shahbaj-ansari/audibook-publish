import { mockAudioBooks } from '../data/mockAudioBooks';
import { BOOK_STATUS, EPISODE_STATUS } from '../constants/statuses';

// Mutable in-memory store — persists mutations within a session
let store = JSON.parse(JSON.stringify(mockAudioBooks));

const delay = (ms = 600) => new Promise(res => setTimeout(res, ms));

// Set to true to always trigger error state for testing
const FORCE_ERROR = false;
const ERROR_RATE = 0.05;

function maybeThrow(msg) {
  if (FORCE_ERROR || Math.random() < ERROR_RATE) {
    throw new Error(msg);
  }
}

function applyFilters(items, filters = {}) {
  const { status, name, dateFrom, dateTo } = filters;
  return items.filter(book => {
    if (status && book.status !== status) return false;
    if (name && !book.name.toLowerCase().includes(name.toLowerCase())) return false;
    if (dateFrom && book.createdAt < dateFrom) return false;
    if (dateTo && book.createdAt > dateTo) return false;
    return true;
  });
}

export const audioBookService = {
  getAll: async ({ filters } = {}) => {
    await delay();
    maybeThrow('Failed to load audiobooks. Please try again.');
    const filtered = applyFilters(store, filters);
    return { items: filtered, total: filtered.length };
  },

  getById: async (id) => {
    await delay(400);
    maybeThrow('Failed to load audiobook details.');
    const book = store.find(b => b.id === id);
    if (!book) throw new Error(`Audiobook "${id}" not found.`);
    return JSON.parse(JSON.stringify(book));
  },

  updateBook: async (updatedBook) => {
    await delay(300);
    maybeThrow('Failed to update audiobook.');
    store = store.map(b => b.id === updatedBook.id ? JSON.parse(JSON.stringify(updatedBook)) : b);
    return JSON.parse(JSON.stringify(updatedBook));
  },

  updateEpisode: async (bookId, updatedEpisode) => {
    await delay(300);
    maybeThrow('Failed to update episode.');
    store = store.map(b => {
      if (b.id !== bookId) return b;
      return {
        ...b,
        episodeList: b.episodeList.map(ep =>
          ep.id === updatedEpisode.id ? { ...updatedEpisode } : ep
        ),
      };
    });
    return JSON.parse(JSON.stringify(updatedEpisode));
  },

  bulkPublish: async (bookIds) => {
    await delay(800);
    maybeThrow('Bulk publish failed. Please try again.');
    store = store.map(b => {
      if (!bookIds.includes(b.id)) return b;
      return {
        ...b,
        status: BOOK_STATUS.PUBLISHED,
        episodeList: b.episodeList.map(ep => ({ ...ep, status: EPISODE_STATUS.PUBLISHED })),
      };
    });
    return { publishedCount: bookIds.length };
  },
};
