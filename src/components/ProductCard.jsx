import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../lib/currency';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="card card-product h-100">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body d-flex flex-column">
        <span className="small text-muted mb-1">{product.vendorName}</span>
        <Link to={`/products/${product.id}`} className="text-decoration-none text-reset">
          <h6 className="fw-bold mb-1" style={{ minHeight: '2.6em' }}>{product.title}</h6>
        </Link>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="fw-bold">{formatINR(product.price)}</span>
          <span className="rating-pill">★ {product.rating?.toFixed?.(1) ?? product.rating}</span>
        </div>
        <button className="btn btn-teal btn-sm mt-auto" onClick={() => addItem(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
