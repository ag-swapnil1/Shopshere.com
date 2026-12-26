// ProductSkeleton.jsx
const bar = "h-3 rounded bg-[var(--surface-2,#e9e8e1)]";

export function Loading({ count = 8 }) {
  return (
    <div className="product-grid" role="status" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="product-card animate-pulse" aria-hidden="true">
          <div className="product-image-wrap" />
          <div className="product-info space-y-3">
            <div className={`${bar} w-1/3`} />
            <div className={`${bar} w-3/4`} />
            <div className={`${bar} w-1/4`} />
          </div>
        </div>
      ))}
    </div>
  );
}