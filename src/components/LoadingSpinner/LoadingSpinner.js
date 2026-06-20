import './LoadingSpinner.css';

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__wheel" />
      <p className="loading-spinner__text">{message}</p>
    </div>
  );
}
