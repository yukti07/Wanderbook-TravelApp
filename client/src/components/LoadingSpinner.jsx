export default function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="loading-wrap">
      <span className="spinner" role="status" aria-label="loading" />
      <span>{label}</span>
    </div>
  );
}
