import { createContext, useContext, useReducer } from 'react';
import { EPISODE_STATUS, BOOK_STATUS } from '../constants/statuses';

export const AudioBooksStateContext = createContext(null);
export const AudioBooksDispatchContext = createContext(null);

const initialState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    status: '',
    name: '',
    dateFrom: '',
    dateTo: '',
  },
  pagination: {
    currentPage: 1,
    pageSize: 10,
    sizeOptions: [10, 20, 30, 40, 50],
  },
  selectedIds: new Set(),
  bulkPublishing: false,
  bulkError: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.field]: action.payload.value },
        pagination: { ...state.pagination, currentPage: 1 },
        selectedIds: new Set(),
        bulkError: null,
      };
    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialState.filters,
        pagination: { ...state.pagination, currentPage: 1 },
        selectedIds: new Set(),
        bulkError: null,
      };
    case 'SET_PAGE':
      return { ...state, pagination: { ...state.pagination, currentPage: action.payload } };
    case 'SET_PAGE_SIZE':
      return { ...state, pagination: { ...state.pagination, pageSize: action.payload, currentPage: 1 } };
    case 'UPDATE_BOOK_STATUS': {
      const { bookId, newStatus } = action.payload;
      const updatedItems = state.items.map(book => {
        if (book.id !== bookId) return book;
        if (newStatus === BOOK_STATUS.PUBLISHED) {
          return {
            ...book,
            status: BOOK_STATUS.PUBLISHED,
            episodeList: book.episodeList.map(ep => ({ ...ep, status: EPISODE_STATUS.PUBLISHED })),
          };
        }
        return { ...book, status: newStatus };
      });
      return { ...state, items: updatedItems };
    }

    // --- Selection actions ---
    case 'TOGGLE_SELECT_ITEM': {
      const next = new Set(state.selectedIds);
      if (next.has(action.payload.id)) {
        next.delete(action.payload.id);
      } else {
        next.add(action.payload.id);
      }
      return { ...state, selectedIds: next, bulkError: null };
    }
    case 'TOGGLE_SELECT_PAGE': {
      const { pageIds } = action.payload;
      const allSelected = pageIds.every(id => state.selectedIds.has(id));
      const next = new Set(state.selectedIds);
      if (allSelected) {
        pageIds.forEach(id => next.delete(id));
      } else {
        pageIds.forEach(id => next.add(id));
      }
      return { ...state, selectedIds: next, bulkError: null };
    }
    case 'SELECT_ALL_FILTERED': {
      const next = new Set(action.payload.filteredIds);
      return { ...state, selectedIds: next, bulkError: null };
    }
    case 'CLEAR_SELECTION':
      return { ...state, selectedIds: new Set(), bulkError: null };
    case 'SET_BULK_PUBLISHING':
      return { ...state, bulkPublishing: action.payload };
    case 'SET_BULK_ERROR':
      return { ...state, bulkError: action.payload };
    case 'BULK_PUBLISH_SUCCESS': {
      const { bookIds } = action.payload;
      const updatedItems = state.items.map(b => {
        if (!bookIds.includes(b.id)) return b;
        return {
          ...b,
          status: BOOK_STATUS.PUBLISHED,
          episodeList: b.episodeList.map(ep => ({ ...ep, status: EPISODE_STATUS.PUBLISHED })),
        };
      });
      return { ...state, items: updatedItems, selectedIds: new Set(), bulkPublishing: false };
    }

    default:
      return state;
  }
}

export function AudioBooksProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AudioBooksStateContext.Provider value={state}>
      <AudioBooksDispatchContext.Provider value={dispatch}>
        {children}
      </AudioBooksDispatchContext.Provider>
    </AudioBooksStateContext.Provider>
  );
}

export function useAudioBooksState() {
  const ctx = useContext(AudioBooksStateContext);
  if (!ctx) throw new Error('useAudioBooksState must be used within AudioBooksProvider');
  return ctx;
}

export function useAudioBooksDispatch() {
  const ctx = useContext(AudioBooksDispatchContext);
  if (!ctx) throw new Error('useAudioBooksDispatch must be used within AudioBooksProvider');
  return ctx;
}
