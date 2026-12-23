export default function OrdersModal({ isOpen, onClose, orders, loading }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="drawer-kicker">PostgreSQL Records</span>
            <h2>Order History</h2>
          </div>
          <button type="button" className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body-scroll">
          {loading ? (
            <div className="empty-msg">Loading order records...</div>
          ) : orders.length === 0 ? (
            <div className="empty-msg">No orders placed yet.</div>
          ) : (
            <div className="orders-stack">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-top">
                    <span className="order-badge">Order #{order.id}</span>
                    <span className="order-date">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : 'Confirmed'}
                    </span>
                  </div>
                  <div className="order-customer">
                    Recipient: <strong>{order.customerName}</strong>
                    {order.address ? ` • ${order.address}` : ''}
                  </div>
                  <div className="order-items">
                    Pieces:{' '}
                    {Array.isArray(order.items) && order.items.length > 0
                      ? order.items
                          .map((i) => `${i.name} (×${i.quantity || 1})`)
                          .join(', ')
                      : 'Line items recorded'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}