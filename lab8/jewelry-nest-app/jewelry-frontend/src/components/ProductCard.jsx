export default function ProductCard({ product, onAddToCart, onInspect, addingId }) {
  const formattedPrice = Number(product.price || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const fallbackImg =
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80';

  return (
    <article className="product-card">
      <div className="product-image-wrap" onClick={() => onInspect(product)}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className="quick-view-chip"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(product);
          }}
        >
          Quick View
        </button>
        <img
          src={product.image || fallbackImg}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-body">
        <div className="product-meta-top">
          <span className="product-category">{product.category || 'Fine Piece'}</span>
          <span className="product-carat">18K • Certified</span>
        </div>

        <h3 className="product-name" onClick={() => onInspect(product)}>
          {product.name}
        </h3>

        <p className="product-desc">
          {product.description ||
            'Hand-finished luxury setting crafted for enduring brilliance and evening poise.'}
        </p>

        <div className="product-divider" />

        <div className="product-footer">
          <div>
            <span className="price-label">Price</span>
            <div className="product-price">${formattedPrice}</div>
          </div>

          <button
            type="button"
            className="btn btn-emerald"
            disabled={addingId === product.id}
            onClick={() => onAddToCart(product)}
          >
            {addingId === product.id ? 'Adding...' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </article>
  );
}