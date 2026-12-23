import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  'All',
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bridal Sets',
];

export default function ShopPage({
  products,
  loading,
  onAddToCart,
  onInspectProduct,
  addingId,
  selectedCategory,
  onSelectCategory,
}) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = useMemo(() => {
    const list = products.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' ||
        item.category?.toLowerCase() === selectedCategory.toLowerCase();
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [products, selectedCategory, search, sortBy]);

  return (
    <main className="container">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">✦ Royal Emerald, Burgundy &amp; Gold Collection</p>
          <h1>
            Adorn Every Moment in <em>Luminous</em> Craft
          </h1>
          <p className="hero-copy">
            Discover heirloom rings, sculptural necklaces, drop earrings, bracelets, and bridal
            ensembles synced live with your NestJS &amp; PostgreSQL catalog.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => onSelectCategory('Bridal Sets')}
            >
              Explore Bridal Sets
            </button>
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => onSelectCategory('All')}
            >
              View Full Vault ({products.length})
            </button>
          </div>
        </div>

        <div className="hero-glass-panel">
          <div className="glass-badge">Atelier Highlights</div>
          <div className="stat-row">
            <div>
              <div className="stat-num">{products.length || '—'}</div>
              <div className="stat-label">Curated Pieces</div>
            </div>
            <div>
              <div className="stat-num">18K</div>
              <div className="stat-label">Gold Standard</div>
            </div>
            <div>
              <div className="stat-num">24/7</div>
              <div className="stat-label">Live DB Sync</div>
            </div>
          </div>
          <p className="glass-note">
            Click any piece to inspect details or add straight to your shopping bag.
          </p>
        </div>
      </section>

      <section className="showcase-strip">
        <div className="strip-card">
          <span className="strip-icon">◈</span>
          <div>
            <strong>Emerald &amp; Amethyst</strong>
            <p>Rich jewel tones balanced with warm golden accents</p>
          </div>
        </div>
        <div className="strip-card">
          <span className="strip-icon">❖</span>
          <div>
            <strong>Bridal &amp; Festive</strong>
            <p>Statement silhouettes crafted for celebrations</p>
          </div>
        </div>
        <div className="strip-card">
          <span className="strip-icon">✦</span>
          <div>
            <strong>Instant Bag &amp; Orders</strong>
            <p>Persistent cart and checkout saved to PostgreSQL</p>
          </div>
        </div>
      </section>

      <section className="toolbar">
        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill ${selectedCategory === cat ? 'pill-active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="toolbar-controls">
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort jewelry"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <input
            type="text"
            className="search-input"
            placeholder="Search rings, emerald, gold..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <div className="results-bar">
        <span>
          Showing <strong>{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'creation' : 'creations'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </span>
        {(search || selectedCategory !== 'All' || sortBy !== 'featured') && (
          <button
            type="button"
            className="link-reset"
            onClick={() => {
              setSearch('');
              setSortBy('featured');
              onSelectCategory('All');
            }}
          >
            Reset filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="state-box">
          <div className="spinner" />
          <p>Curating your fine jewelry collection...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="state-box">
          <p>No jewelry pieces matched your filter.</p>
          <button
            type="button"
            className="btn btn-emerald"
            onClick={() => {
              setSearch('');
              onSelectCategory('All');
            }}
          >
            Show All Pieces
          </button>
        </div>
      ) : (
        <section className="product-grid">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onInspect={onInspectProduct}
              addingId={addingId}
            />
          ))}
        </section>
      )}
    </main>
  );
}