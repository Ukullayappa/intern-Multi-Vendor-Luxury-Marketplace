import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { vendors } from '../data/vendors';
import ProductCard from '../components/ProductCard';
import VendorCard from '../components/VendorCard';

const categoryTiles = [
  { label: 'Watches', value: 'mens-watches', emoji: '⌚' },
  { label: 'Fine Jewellery', value: 'womens-jewellery', emoji: '💍' },
  { label: 'Fragrances', value: 'fragrances', emoji: '🌹' },
  { label: 'Designer Wear', value: 'womens-dresses', emoji: '👗' },
  { label: 'Leather & Eyewear', value: 'womens-bags', emoji: '🕶️' },
  { label: 'Fine Interiors', value: 'furniture', emoji: '🛋️' },
];

export default function Home() {
  const { products, loading } = useProducts({ limit: 40 });
  const featured = products.slice(0, 8);
  const topVendors = [...vendors].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <>
      <section className="hero-section-mv py-5 px-3">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="eyebrow" style={{ color: 'var(--mv-gold)' }}>A Curated Luxury Marketplace</span>
              <h1 className="display-4 display-font mb-3 mt-2">
                Fine houses, one address. <span style={{ color: 'var(--mv-gold)' }}>Shopped royally.</span>
              </h1>
              <hr className="gold-rule" style={{ marginLeft: 0 }} />
              <p className="lead" style={{ color: '#C7C3B4' }}>
                Watches, fine jewellery, rare fragrances, and designer ready-to-wear
                from independent maisons — presented under one refined roof.
              </p>
              <div className="d-flex gap-3 flex-wrap mt-2">
                <Link to="/products" className="btn btn-teal btn-lg">Enter the marketplace</Link>
                <Link to="/vendors" className="btn btn-lg btn-outline-light rounded-1">Meet the vendors</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="h3 display-font mb-4">Shop by category</h2>
        <div className="row g-3">
          {categoryTiles.map((c) => (
            <div className="col-4 col-md-2" key={c.value}>
              <Link
                to={`/products?category=${c.value}`}
                className="d-flex flex-column align-items-center text-decoration-none text-reset p-3 rounded-3 bg-white shadow-sm h-100"
              >
                <span style={{ fontSize: '2rem' }}>{c.emoji}</span>
                <span className="small fw-semibold mt-2 text-center">{c.label}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h3 display-font mb-0">Top-rated vendors</h2>
          <Link to="/vendors" className="fw-semibold text-decoration-none">See all →</Link>
        </div>
        <div className="row g-4">
          {topVendors.map((v) => (
            <div className="col-md-4" key={v.id}><VendorCard vendor={v} /></div>
          ))}
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h3 display-font mb-0">Featured products</h2>
          <Link to="/products" className="fw-semibold text-decoration-none">See all →</Link>
        </div>
        {loading ? (
          <p className="text-muted">Loading live catalog…</p>
        ) : (
          <div className="row g-4">
            {featured.map((p) => (
              <div className="col-6 col-md-3" key={p.id}><ProductCard product={p} /></div>
            ))}
          </div>
        )}
      </section>

      <section className="container pb-5">
        <div className="bg-indigo text-white rounded-4 p-5 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div>
            <h3 className="display-font mb-2" style={{color:'var(--mv-gold)'}}>Join the maison</h3>
            <p className="mb-md-0" style={{ color: '#C7C3B4' }}>List your atelier and reach discerning shoppers.</p>
          </div>
          <Link to="/vendors" className="btn btn-teal btn-lg mt-3 mt-md-0">Learn more</Link>
        </div>
      </section>
    </>
  );
}
