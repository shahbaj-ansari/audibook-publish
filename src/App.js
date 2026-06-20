import { Routes, Route, Navigate } from 'react-router-dom';
import { AudioBooksProvider } from './context/AudioBooksContext';
import { AudioBookDetailProvider } from './context/AudioBookDetailContext';
import AudioBooksPage from './pages/AudioBooksPage';
import AudioBookDetailPage from './pages/AudioBookDetailPage';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <nav className="app__nav">
        <a className="app__nav-brand" href="/audiobooks">Audiobooks</a>
      </nav>

      <main className="app__main">
        <Routes>
          <Route path="/" element={<Navigate to="/audiobooks" replace />} />
          <Route
            path="/audiobooks"
            element={
              <AudioBooksProvider>
                <AudioBooksPage />
              </AudioBooksProvider>
            }
          />
          <Route
            path="/detail"
            element={
              <AudioBookDetailProvider>
                <AudioBookDetailPage />
              </AudioBookDetailProvider>
            }
          />
          <Route path="*" element={<Navigate to="/audiobooks" replace />} />
        </Routes>
      </main>
    </div>
  );
}
