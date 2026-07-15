import { Link } from 'react-router-dom';

export default function VendorCard({ vendor }) {
  return (
    <Link to={`/vendors/${vendor.id}`} className="text-decoration-none text-reset">
      <div className="card card-vendor h-100 p-4 d-flex flex-row align-items-center gap-3">
        <div className="vendor-avatar" style={{ backgroundColor: vendor.color }}>
          {vendor.initials}
        </div>
        <div>
          <h6 className="fw-bold mb-1">{vendor.name}</h6>
          <p className="small text-muted mb-1">{vendor.tagline}</p>
          <span className="rating-pill">★ {vendor.rating}</span>
        </div>
      </div>
    </Link>
  );
}
