export default function ProductDetailModal({ product, onClose, onAddToCart, addingId }) {
  if (!product) return null;

  const formattedPrice = Number(product.price || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const fallbackImg =
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card detail-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="detail-close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="detail-grid">
          <div className="detail-image-box">
            <img
              src={product.image || fallbackImg}
              alt={product.name}
              className="detail-image"
            />
          </div>

          <div className="detail-info">
            <div className="detail-kicker">
              {product.category || 'Atelier Piece'}
              {product.badge ? ` • ${product.badge}` : ''}
            </div>
            <h2 className="detail-title">{product.name}</h2>
            <div className="detail-price">${formattedPrice}</div>

            <p className="detail-copy">
              {product.description ||
                'Sculpted with precision in rich precious tones and set with luminous stones. Comes presented in a velvet keepsake box with authenticity documentation.'}
            </p>

            <ul className="detail-specs">
              <li>
                <span>Metal &amp; Finish</span>
                <strong>Warm Gold &amp; Deep Gem Setting</strong>
              </li>
              <li>
                <span>Craftsmanship</span>
                <strong>Hand-Polished Atelier Finish</strong>
              </li>
              <li>
                <span>Packaging</span>
                <strong>Velvet Presentation Case</strong>
              </li>
            </ul>

            <button
              type="button"
              className="btn btn-burgundy full-width detail-cta"
              disabled={addingId === product.id}
              onClick={() => onAddToCart(product)}
            >
              {addingId === product.id ? 'Adding to Bag...' : 'Add to Shopping Bag'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}