import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container section">
      <div className="empty-cart">
        <p className="not-found__code">404</p>
        <h1>Page not found</h1>
        <p>The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
