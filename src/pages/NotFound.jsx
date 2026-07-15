import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-font display-1">404</h1>
      <p className="text-muted mb-4">This aisle doesn't exist.</p>
      <Link to="/" className="btn btn-teal">Back home</Link>
    </div>
  );
}
