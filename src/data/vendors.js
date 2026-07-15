// Vendor data — plain static JS/JSON, per the brief's "students can use
// static data or JSON data" allowance. Positioned as a curated LUXURY marketplace, so every vendor maps to premium
// DummyJSON categories (watches, fine jewellery, fragrances, designer fashion,
// leather goods, fine home) — the live product photography stays upscale
// because the category selection itself is upscale.
export const vendors = [
  {
    id: 1,
    name: 'Château Time',
    tagline: 'Fine Swiss-style watches',
    categories: ['mens-watches', 'womens-watches'],
    rating: 4.8,
    initials: 'CT',
    color: '#8A6B22',
  },
  {
    id: 2,
    name: 'Maison Bijoux',
    tagline: 'Fine jewellery & heirloom pieces',
    categories: ['womens-jewellery'],
    rating: 4.9,
    initials: 'MB',
    color: '#6B2B3A',
  },
  {
    id: 3,
    name: 'Lumière Parfums',
    tagline: 'Rare fragrances & beauty rituals',
    categories: ['fragrances', 'beauty', 'skin-care'],
    rating: 4.7,
    initials: 'LP',
    color: '#3E4C6D',
  },
  {
    id: 4,
    name: 'Atelier Noir',
    tagline: 'Designer ready-to-wear',
    categories: ['womens-dresses', 'mens-shirts', 'tops', 'womens-shoes', 'mens-shoes'],
    rating: 4.6,
    initials: 'AN',
    color: '#1F2937',
  },
  {
    id: 5,
    name: 'Belmont & Co.',
    tagline: 'Leather goods & eyewear',
    categories: ['womens-bags', 'sunglasses'],
    rating: 4.8,
    initials: 'BC',
    color: '#5C4033',
  },
  {
    id: 6,
    name: 'Regency Living',
    tagline: 'Fine furniture & interiors',
    categories: ['furniture', 'home-decoration', 'kitchen-accessories'],
    rating: 4.7,
    initials: 'RL',
    color: '#2F4538',
  },
];

export function vendorForCategory(category) {
  return (
    vendors.find((v) => v.categories.includes(category)) ||
    vendors[category ? category.length % vendors.length : 0]
  );
}
