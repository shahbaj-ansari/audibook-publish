import { createContext, useContext, useReducer } from 'react';
import { EPISODE_STATUS, BOOK_STATUS } from '../constants/statuses';

export const AudioBookDetailStateContext = createContext(null);
export const AudioBookDetailDispatchContext = createContext(null);

const initialState = {
  book: null,
  loading: false,
  error: null,
  episodeFilters: {
    status: '',
    dateFrom: '',
    dateTo: '',
  },
};

export function deriveBookStatusFromEpisodes(episodes, currentStatus) {
  const publishedCount = episodes.filter(e => e.status === EPISODE_STATUS.PUBLISHED).length;
  if (publishedCount === 0) {
    if (currentStatus === BOOK_STATUS.PUBLISHED || currentStatus === BOOK_STATUS.PARTIALLY_PUBLISHED) {
      return BOOK_STATUS.DRAFT;
    }
    return currentStatus;
  }
  if (publishedCount === episodes.length) return BOOK_STATUS.PUBLISHED;
  return BOOK_STATUS.PARTIALLY_PUBLISHED;
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_BOOK':
      return { ...state, book: action.payload, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_EPISODE_FILTER':
      return {
        ...state,
        episodeFilters: { ...state.episodeFilters, [action.payload.field]: action.payload.value },
      };
    case 'RESET_EPISODE_FILTERS':
      return { ...state, episodeFilters: initialState.episodeFilters };
    case 'UPDATE_BOOK_STATUS': {
      const newStatus = action.payload;
      if (!state.book) return state;
      if (newStatus === BOOK_STATUS.PUBLISHED) {
        return {
          ...state,
          book: {
            ...state.book,
            status: BOOK_STATUS.PUBLISHED,
            episodeList: state.book.episodeList.map(ep => ({ ...ep, status: EPISODE_STATUS.PUBLISHED })),
          },
        };
      }
      return { ...state, book: { ...state.book, status: newStatus } };
    }
    case 'UPDATE_EPISODE_STATUS': {
      if (!state.book) return state;
      const { episodeId, newStatus } = action.payload;
      const updatedEpisodes = state.book.episodeList.map(ep =>
        ep.id === episodeId ? { ...ep, status: newStatus } : ep
      );
      const derivedStatus = deriveBookStatusFromEpisodes(updatedEpisodes, state.book.status);
      return {
        ...state,
        book: { ...state.book, status: derivedStatus, episodeList: updatedEpisodes },
      };
    }
    default:
      return state;
  }
}

export function AudioBookDetailProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AudioBookDetailStateContext.Provider value={state}>
      <AudioBookDetailDispatchContext.Provider value={dispatch}>
        {children}
      </AudioBookDetailDispatchContext.Provider>
    </AudioBookDetailStateContext.Provider>
  );
}

export function useAudioBookDetailState() {
  const ctx = useContext(AudioBookDetailStateContext);
  if (!ctx) throw new Error('useAudioBookDetailState must be used within AudioBookDetailProvider');
  return ctx;
}

export function useAudioBookDetailDispatch() {
  const ctx = useContext(AudioBookDetailDispatchContext);
  if (!ctx) throw new Error('useAudioBookDetailDispatch must be used within AudioBookDetailProvider');
  return ctx;
}
