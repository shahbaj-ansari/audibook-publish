import { useSearchParams } from 'react-router-dom';
import AudioBookDetail from '../components/AudioBookDetail/AudioBookDetail';
import EpisodeList from '../components/EpisodeList/EpisodeList';
import EpisodeFilters from '../components/EpisodeFilters/EpisodeFilters';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import { useAudioBookDetail } from '../hooks/useAudioBookDetail';
import './AudioBookDetailPage.css';

export default function AudioBookDetailPage() {
  const [searchParams] = useSearchParams();
  const bookId = searchParams.get('id');

  const {
    book,
    loading,
    error,
    episodeFilters,
    filteredEpisodes,
    onBookStatusChange,
    onEpisodeStatusChange,
    onEpisodeFilterChange,
    onResetEpisodeFilters,
  } = useAudioBookDetail(bookId);

  if (!bookId) {
    return (
      <div className="ab-detail-page">
        <ErrorMessage message="No audiobook ID provided. Please go back and select a book." />
      </div>
    );
  }

  if (loading) return <div className="ab-detail-page"><LoadingSpinner message="Loading audiobook..." /></div>;
  if (error) return <div className="ab-detail-page"><ErrorMessage message={error} /></div>;
  if (!book) return null;

  return (
    <div className="ab-detail-page">
      <AudioBookDetail book={book} onStatusChange={onBookStatusChange} />

      <section className="ab-detail-page__episodes">
        <div className="ab-detail-page__episodes-header">
          <h2 className="ab-detail-page__section-title">
            Episodes
            <span className="ab-detail-page__episode-count">
              {filteredEpisodes.length} / {book.episodeList.length}
            </span>
          </h2>
        </div>

        <EpisodeFilters
          filters={episodeFilters}
          onFilterChange={onEpisodeFilterChange}
          onReset={onResetEpisodeFilters}
        />

        <EpisodeList
          episodes={filteredEpisodes}
          onEpisodeStatusChange={onEpisodeStatusChange}
        />
      </section>
    </div>
  );
}
