import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { vendorForCategory } from '../data/vendors';
import { toINR, formatINR } from '../lib/currency';

export default function ProductDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then((p) => {
        const vendor = vendorForCategory(p.category);
        // Same USD -> INR conversion used by the product listing/catalog hook,
        // so a price never changes just from navigating between pages.
        setProduct({ ...p, price: toINR(p.price), vendor });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container py-5 text-center text-muted">Loading product…</div>;
  if (error || !product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-teal mt-3">Back to shop</Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-lg-6">
          <div className="card-product mb-3 p-2">
            <img src={images[activeImage]} alt={product.title} style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 10 }} />
          </div>
          <div className="d-flex gap-2">
            {images.slice(0, 5).map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                onClick={() => setActiveImage(i)}
                style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: activeImage === i ? '2px solid var(--mv-teal)' : '2px solid transparent' }}
              />
            ))}
          </div>
        </div>
        <div className="col-lg-6">
          <Link to={`/vendors/${product.vendor.id}`} className="d-inline-flex align-items-center gap-2 text-decoration-none mb-3">
            <span className="vendor-avatar" style={{ width: 32, height: 32, fontSize: '0.75rem', backgroundColor: product.vendor.color }}>
              {product.vendor.initials}
            </span>
            <span className="fw-semibold text-reset">{product.vendor.name}</span>
          </Link>
          <h1 className="display-font h2">{product.title}</h1>
          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="rating-pill">★ {product.rating}</span>
            <span className="small text-muted text-capitalize">{product.category.replace('-', ' ')}</span>
            <span className={`small fw-semibold ${product.stock > 0 ? 'text-teal' : 'text-danger'}`}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>
          <h3 className="fw-bold mb-3">{formatINR(product.price)}</h3>
          <p className="text-muted">{product.description}</p>
          <button
            className="btn btn-teal btn-lg mt-3"
            disabled={product.stock === 0}
            onClick={() => addItem({
              id: product.id, title: product.title, price: product.price,
              thumbnail: product.thumbnail, vendorName: product.vendor.name, vendorId: product.vendor.id,
            })}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
