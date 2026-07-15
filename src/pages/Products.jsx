import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import CategoryChips from '../components/CategoryChips';
import { formatINR } from '../lib/currency';

const categories = [
  { label: 'All', value: '' },
  { label: "Men's Watches", value: 'mens-watches' },
  { label: "Women's Watches", value: 'womens-watches' },
  { label: 'Fine Jewellery', value: 'womens-jewellery' },
  { label: 'Fragrances', value: 'fragrances' },
  { label: 'Beauty', value: 'beauty' },
  { label: 'Skincare', value: 'skin-care' },
  { label: "Men's Shirts", value: 'mens-shirts' },
  { label: "Women's Dresses", value: 'womens-dresses' },
  { label: 'Bags', value: 'womens-bags' },
  { label: 'Sunglasses', value: 'sunglasses' },
  { label: 'Furniture', value: 'furniture' },
  { label: 'Home Decor', value: 'home-decoration' },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') || '';
  const { products, loading, error } = useProducts({ category: activeCategory || undefined, limit: 60 });

  const [query, setQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(200000);
  const [sortBy, setSortBy] = useState('relevance');

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) => p.title.toLowerCase().includes(query.toLowerCase()) && p.price <= maxPrice
    );
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, query, maxPrice, sortBy]);

  return (
    <div className="container py-5">
      <h1 className="h2 display-font mb-4">Shop all products</h1>

      <div className="mb-4">
        <CategoryChips
          categories={categories}
          active={activeCategory}
          onSelect={(v) => setParams(v ? { category: v } : {})}
        />
      </div>

      <div className="row g-3 align-items-center mb-4">
        <div className="col-md-5">
          <input
            className="form-control"
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label small mb-0">Max price: {formatINR(maxPrice)}</label>
          <input type="range" min="500" max="200000" step="500" className="form-range" value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))} />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {loading && <p className="text-muted">Loading live catalog…</p>}
      {error && <p className="text-warning small">Live catalog unreachable — showing offline sample. ({error})</p>}
      {!loading && filtered.length === 0 && <p className="text-muted">No products match your filters.</p>}

      <div className="row g-4">
        {filtered.map((p) => (
          <div className="col-6 col-md-4 col-lg-3" key={p.id}><ProductCard product={p} /></div>
        ))}
      </div>
    </div>
  );
}
