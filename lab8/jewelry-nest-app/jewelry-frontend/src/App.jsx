import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ShopPage from './pages/ShopPage';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import OrdersModal from './components/OrdersModal';
import ProductDetailModal from './components/productDetailModal';
import {
  fetchProducts,
  fetchCart,
  addToCart,
  loginUser,
  registerUser,
  fetchOrders,
  checkoutOrder,
} from './api/storeApi';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inspectedProduct, setInspectedProduct] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('jewelry_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loadingProducts, setLoadingProducts] = useState(true);
  const [addingId, setAddingId] = useState(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [toast, setToast] = useState('');

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }

  async function loadInitialData() {
    setLoadingProducts(true);
    try {
      const [prods, cart] = await Promise.all([fetchProducts(), fetchCart()]);
      setProducts(Array.isArray(prods) ? prods : []);
      setCartItems(Array.isArray(cart) ? cart : []);
    } catch (err) {
      showToast(err.message || 'Could not reach backend on port 4000.');
    } finally {
      setLoadingProducts(false);
    }
  }

  useEffect(() => {
    loadInitialData();
  }, []);

  async function handleAddToCart(product) {
    setAddingId(product.id);
    try {
      const res = await addToCart(product);
      if (Array.isArray(res?.cart)) {
        setCartItems(res.cart);
      } else {
        const updated = await fetchCart();
        setCartItems(Array.isArray(updated) ? updated : []);
      }
      setInspectedProduct(null);
      showToast(`${product.name} added to your bag`);
    } catch (err) {
      showToast(err.message || 'Failed to add to bag');
    } finally {
      setAddingId(null);
    }
  }

  async function handleCheckout(payload) {
    setCheckingOut(true);
    try {
      await checkoutOrder(payload);
      setCartItems([]);
      setCartOpen(false);
      showToast('Order confirmed and saved to PostgreSQL!');
    } finally {
      setCheckingOut(false);
    }
  }

  async function handleAuth(mode, payload) {
    const res =
      mode === 'register' ? await registerUser(payload) : await loginUser(payload);
    if (res?.user) {
      setUser(res.user);
      localStorage.setItem('jewelry_user', JSON.stringify(res.user));
      showToast(res.message || `Welcome, ${res.user.name || res.user.email}!`);
    }
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem('jewelry_user');
    showToast('Signed out');
  }

  async function handleOpenOrders() {
    setOrdersOpen(true);
    setLoadingOrders(true);
    try {
      const data = await fetchOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      showToast(err.message || 'Failed to load orders');
    } finally {
      setLoadingOrders(false);
    }
  }

  const totalBagCount = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0,
  );

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenOrders={handleOpenOrders}
        onLogout={handleLogout}
        onResetFilters={() => setSelectedCategory('All')}
      />

      {toast && <div className="toast">✦ {toast}</div>}

      <ShopPage
        products={products}
        loading={loadingProducts}
        onAddToCart={handleAddToCart}
        onInspectProduct={(p) => setInspectedProduct(p)}
        addingId={addingId}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>Aura &amp; Amethyst</strong>
            <span> • Handcrafted Fine Jewelry Atelier</span>
          </div>
          <div className="footer-meta">NestJS • TypeORM • PostgreSQL • React</div>
        </div>
      </footer>

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        addingId={addingId}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        user={user}
        onCheckout={handleCheckout}
        submitting={checkingOut}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={handleAuth}
      />

      <OrdersModal
        isOpen={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        orders={orders}
        loading={loadingOrders}
      />
    </div>
  );
}