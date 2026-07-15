import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../lib/currency';

export default function Cart() {
  const { items, subtotal, shipping, total, increase, decrease, removeItem } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2 className="display-font mb-3">Your cart is empty</h2>
        <p className="text-muted mb-4">Browse the shop to find something you'll love.</p>
        <Link to="/products" className="btn btn-teal btn-lg">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="h2 display-font mb-4">Your cart</h1>
      <div className="row g-4">
        <div className="col-lg-8">
          {items.map((item) => (
            <div key={item.id} className="d-flex align-items-center gap-3 bg-white rounded-3 border p-3 mb-3">
              <img src={item.thumbnail} alt={item.title} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 8 }} />
              <div className="flex-grow-1">
                <h6 className="fw-bold mb-1">{item.title}</h6>
                <p className="small text-muted mb-0">Sold by {item.vendorName} · {formatINR(item.price)} each</p>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button className="qty-btn-mv" onClick={() => decrease(item.id)}>−</button>
                <span className="fw-semibold" style={{ minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                <button className="qty-btn-mv" onClick={() => increase(item.id)}>+</button>
              </div>
              <div className="fw-bold" style={{ minWidth: 90, textAlign: 'right' }}>{formatINR(item.price * item.qty)}</div>
              <button className="btn btn-sm text-danger" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="col-lg-4">
          <div className="bg-white rounded-3 border p-4">
            <h5 className="fw-bold mb-3">Order summary</h5>
            <div className="d-flex justify-content-between small mb-2"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
            <div className="d-flex justify-content-between small mb-2"><span>Shipping</span><span>{formatINR(shipping)}</span></div>
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-4"><span>Total</span><span>{formatINR(total)}</span></div>
            <button className="btn btn-teal w-100" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
