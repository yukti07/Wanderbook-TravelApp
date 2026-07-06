import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty">
      <h1>404</h1>
      <p>We couldn't find the page you were looking for.</p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  );
}
