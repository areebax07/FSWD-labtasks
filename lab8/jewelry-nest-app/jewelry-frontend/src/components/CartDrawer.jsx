import { useState, useEffect } from 'react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  user,
  onCheckout,
  submitting,
}) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.name && !customerName) {
      setCustomerName(user.name);
    }
  }, [user]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    try {
      await onCheckout({
        customerName: customerName.trim(),
        address: address.trim() || undefined,
      });
      setAddress('');
    } catch (err) {
      setError(err.message || 'Could not place order.');
    }
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Shopping Bag ({cartItems.length})</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-msg">Your bag is currently empty.</div>
          ) : (
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-meta">
                      Qty: {item.quantity || 1} × ${Number(item.price).toFixed(2)}
                    </div>
                  </div>
                  <div className="cart-item-total">
                    ${(Number(item.price) * Number(item.quantity || 1)).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form className="drawer-footer" onSubmit={handleSubmit}>
          <div className="subtotal-row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <input
            type="text"
            className="field"
            placeholder="Customer full name *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
          />
          <input
            type="text"
            className="field"
            placeholder="Delivery address (optional)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          {error && <div className="error-text">{error}</div>}

          <button
            type="submit"
            className="btn btn-burgundy full-width"
            disabled={submitting || cartItems.length === 0}
          >
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>
      </aside>
    </div>
  );
}