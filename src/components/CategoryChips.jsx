export default function CategoryChips({ categories, active, onSelect }) {
  return (
    <div className="d-flex gap-2 overflow-auto pb-2">
      {categories.map((c) => (
        <button
          key={c.value}
          className={`category-chip border-0 ${active === c.value ? 'active' : ''}`}
          onClick={() => onSelect(c.value)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
