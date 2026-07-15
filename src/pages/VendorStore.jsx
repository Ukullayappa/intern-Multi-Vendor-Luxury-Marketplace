import { useParams, Link } from 'react-router-dom';
import { vendors } from '../data/vendors';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

export default function VendorStore() {
  const { id } = useParams();
  const vendor = vendors.find((v) => v.id === Number(id));
  const { products, loading } = useProducts({ categories: vendor?.categories, limit: 40 });

  if (!vendor) {
    return (
      <div className="container py-5 text-center">
        <h2>Vendor not found</h2>
        <Link to="/vendors" className="btn btn-teal mt-3">Back to vendors</Link>
      </div>
    );
  }

  return (
    <>
      <div className="hero-section-mv py-5">
        <div className="container py-3 d-flex align-items-center gap-4">
          <div className="vendor-avatar" style={{ width: 80, height: 80, fontSize: '1.6rem', backgroundColor: vendor.color }}>
            {vendor.initials}
          </div>
          <div>
            <h1 className="display-font mb-1">{vendor.name}</h1>
            <p className="mb-1" style={{ color: '#C7CCDA' }}>{vendor.tagline}</p>
            <span className="rating-pill">★ {vendor.rating}</span>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <h2 className="h4 display-font mb-4">Products from {vendor.name}</h2>
        {loading ? (
          <p className="text-muted">Loading storefront…</p>
        ) : (
          <div className="row g-4">
            {products.map((p) => (
              <div className="col-6 col-md-4 col-lg-3" key={p.id}><ProductCard product={p} /></div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
