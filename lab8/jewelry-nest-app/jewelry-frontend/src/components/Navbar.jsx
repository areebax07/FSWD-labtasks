export default function Navbar({
  user,
  cartCount,
  onOpenCart,
  onOpenAuth,
  onOpenOrders,
  onLogout,
  onResetFilters,
}) {
  return (
    <header className="navbar">
      <div className="announcement-bar">
        <span>Complimentary Insured Delivery • Hallmarked 18k Gold, Emerald &amp; Amethyst</span>
      </div>

      <div className="nav-inner">
        <button type="button" className="brand" onClick={onResetFilters}>
          <span className="brand-crest">❖</span>
          <span className="brand-text">
            <span className="brand-title">Aura &amp; Amethyst</span>
            <span className="brand-sub">High Jewelry &amp; Bridal</span>
          </span>
        </button>

        <div className="nav-actions">
          <button type="button" className="nav-link-btn" onClick={onOpenOrders}>
            Orders
          </button>

          {user ? (
            <>
              <span className="user-pill">✦ {user.name || user.email}</span>
              <button type="button" className="btn btn-outline-gold" onClick={onLogout}>
                Sign Out
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-outline-gold" onClick={onOpenAuth}>
              Member Sign In
            </button>
          )}

          <button type="button" className="btn btn-gold bag-btn" onClick={onOpenCart}>
            <span>Bag</span>
            <span className="bag-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}