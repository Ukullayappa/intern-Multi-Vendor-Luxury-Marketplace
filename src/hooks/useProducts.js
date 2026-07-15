import { useEffect, useState } from 'react';
import { vendorForCategory } from '../data/vendors';
import { toINR } from '../lib/currency';

const API = 'https://dummyjson.com/products';
// Only pull categories our vendors actually cover — all premium/luxury
// lines — so every product shown in the app has a real matching storefront
// and the live photography stays consistently upscale.
const RELEVANT_CATEGORIES = [
  'mens-watches', 'womens-watches', 'womens-jewellery',
  'fragrances', 'beauty', 'skin-care',
  'mens-shirts', 'womens-dresses', 'tops', 'womens-shoes', 'mens-shoes',
  'womens-bags', 'sunglasses',
  'furniture', 'home-decoration', 'kitchen-accessories',
];

function mapProduct(p) {
  const vendor = vendorForCategory(p.category);
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    price: toINR(p.price), // DummyJSON prices arrive in USD — converted to ₹ here, once
    rating: p.rating,
    stock: p.stock,
    category: p.category,
    brand: p.brand || vendor.name,
    thumbnail: p.thumbnail,
    images: p.images?.length ? p.images : [p.thumbnail],
    vendorId: vendor.id,
    vendorName: vendor.name,
  };
}

/** Fetches a live catalog of real products (with real photos) from the
 * public DummyJSON API and tags each one with a local vendor. Accepts either
 * a single `category`, or a `categories` array (used for vendor storefronts
 * that span more than one DummyJSON category — e.g. a fashion house selling
 * both dresses and shirts). Falls back to a small offline sample (using
 * DummyJSON's own placeholder-image generator) if the network request fails. */
export function useProducts({ category, categories, limit = 60 } = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const catKey = categories ? categories.join(',') : '';

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    const catList = categories?.length ? categories : category ? [category] : null;
    const urls = catList
      ? catList.map((c) => `${API}/category/${c}?limit=${limit}`)
      : [`${API}?limit=${limit}`];

    Promise.all(
      urls.map((url) =>
        fetch(url).then((res) => {
          if (!res.ok) throw new Error(`API responded ${res.status}`);
          return res.json();
        })
      )
    )
      .then((results) => {
        if (cancelled) return;
        let items = results.flatMap((data) => (data.products || []).map(mapProduct));
        if (!catList) {
          items = items.filter((p) => RELEVANT_CATEGORIES.includes(p.category));
        }
        // de-dupe (defensive, in case of overlapping categories) and cap to `limit`
        const seen = new Set();
        items = items.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true))).slice(0, limit);
        setProducts(items);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Falling back to offline sample catalog:', err);
        setError(err.message);
        setProducts(offlineFallback());
      })
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, [category, catKey, limit]);

  return { products, loading, error };
}

function offlineFallback() {
  const items = [
    { title: 'Signature Leather Wallet', price: 3490 },
    { title: 'Classic Cufflink Set', price: 2290 },
    { title: 'Silk Pocket Square', price: 1590 },
    { title: 'Suede Loafers', price: 6990 },
  ];
  return items.map(({ title, price }, i) => ({
    id: `offline-${i}`,
    title,
    description: 'Sample product shown while offline — connect to the internet to load the live catalog.',
    price,
    rating: 4.2,
    stock: 25,
    category: 'sample',
    brand: 'Marketa Atelier',
    thumbnail: `https://dummyjson.com/image/400x400/EDEDED/333333?text=${encodeURIComponent(title)}`,
    images: [`https://dummyjson.com/image/400x400/EDEDED/333333?text=${encodeURIComponent(title)}`],
    vendorId: (i % 6) + 1,
    vendorName: 'Marketa Atelier',
  }));
}
