import { useState } from 'react';
import { vendors } from '../data/vendors';
import VendorCard from '../components/VendorCard';

export default function Vendors() {
  const [query, setQuery] = useState('');
  const filtered = vendors.filter(
    (v) => v.name.toLowerCase().includes(query.toLowerCase()) ||
           v.tagline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container py-5">
      <h1 className="h2 display-font mb-4">All vendors</h1>
      <input
        className="form-control mb-4"
        style={{ maxWidth: 420 }}
        placeholder="Search vendors…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="row g-4">
        {filtered.map((v) => (
          <div className="col-md-6 col-lg-4" key={v.id}><VendorCard vendor={v} /></div>
        ))}
      </div>
    </div>
  );
}
