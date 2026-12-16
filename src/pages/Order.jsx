import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import Modal from '../components/Modal';

function CartIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M9 12h7l7 31h27l7-22H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="28" cy="52" r="3" fill="currentColor"/><circle cx="47" cy="52" r="3" fill="currentColor"/><path d="m28 28 7 7 13-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Order() {
  const { cartItems, itemCount, changeQty, removeFromCart, subtotal, gst, service, total, orderNotes, setOrderNotes, clearCart, setLastOrder } = useCart();
  const { notify, setOrders, tables, setTableStatus } = useRestaurant();
  const [showPopup, setShowPopup] = useState(false);
  const [tableId, setTableId] = useState('');
  const [fulfilment, setFulfilment] = useState('Dine in');
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState('');
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const payableTotal = total - discount;

  function placeOrder() {
    if (!cartItems.length) return;
    const order = { id: Date.now(), createdAt: new Date().toLocaleString(), items: cartItems, notes: orderNotes, fulfilment, tableId: fulfilment === 'Dine in' && tableId ? Number(tableId) : null, total: payableTotal };
    setLastOrder(order);
    setOrders(current => [...current, order]);
    if (order.tableId) setTableStatus(order.tableId, 'ordering');
    clearCart();
    setOrderNotes('');
    setShowPopup(true);
    notify('Your order has been sent to the kitchen.');
  }

  return (
    <section className="page active-page order-page" id="order">
      <div className="order-heading"><div><span className="order-kicker">A GOOD MEAL IS ALMOST HERE</span><h1 className="page-title">Your Order</h1></div>{itemCount > 0 && <span className="order-count">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag</span>}</div>
      {!cartItems.length ? (
        <section className="empty-cart order-empty">
          <div className="empty-orbit orbit-one" /><div className="empty-orbit orbit-two" />
          <div className="empty-cart-icon"><CartIcon /><span>✦</span></div>
          <span className="order-kicker">YOUR TABLE IS WAITING</span>
          <h2>Your cart is taking a little breather.</h2>
          <p>Explore the menu and find something lovely to bring to the table.</p>
          <Link to="/menu" className="btn-primary order-browse">Explore the menu <span>→</span></Link>
          <small>Freshly prepared, just for you.</small>
        </section>
      ) : (
        <div className="order-layout">
          <div className="order-main">
            <div className="order-list-heading"><h2>In your bag</h2><button type="button" onClick={clearCart}>Clear bag</button></div>
            <div className="cart-container">
              {cartItems.map((item, index) => <article className="cart-item order-item" key={item.id} style={{ animationDelay: `${index * 70}ms` }}>
                <img className="order-item-photo" src={item.image} alt={item.name} />
                <div className="order-item-details"><span className="order-item-category">{item.category} · {item.veg ? 'VEG' : 'NON-VEG'}</span><h3>{item.name}</h3><p>₹{item.price.toFixed(2)} <span>each</span></p><button className="order-remove" type="button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
                <div className="order-item-end"><div className="qty-controls"><button className="qty-btn" type="button" onClick={() => changeQty(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button><span className="qty-value">{item.qty}</span><button className="qty-btn" type="button" onClick={() => changeQty(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button></div><strong>₹{(item.price * item.qty).toFixed(2)}</strong></div>
              </article>)}
            </div>
            <label className="notes-section order-notes" htmlFor="orderNotes"><span>Anything we should know?</span><small>Special instructions for the kitchen</small><textarea id="orderNotes" rows="3" value={orderNotes} onChange={event => setOrderNotes(event.target.value)} placeholder="Less spicy, no onions..." /></label>
            <Link to="/menu" className="order-continue">← Keep exploring the menu</Link>
          </div>
          <aside className="bill-card order-summary">
            <span className="order-kicker">THE FINAL TOUCH</span><h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><strong>₹{subtotal.toFixed(2)}</strong></div>
            <div className="summary-row"><span>GST <small>(5%)</small></span><strong>₹{gst.toFixed(2)}</strong></div>
            <div className="summary-row"><span>Service charge <small>(5%)</small></span><strong>₹{service.toFixed(2)}</strong></div>
            <div className="fulfilment-choice"><span>Enjoy your meal</span><div>{['Dine in', 'Takeaway'].map(option => <button type="button" key={option} className={fulfilment === option ? 'selected' : ''} onClick={() => setFulfilment(option)}>{option}</button>)}</div>{fulfilment === 'Dine in' && <select aria-label="Choose a table" value={tableId} onChange={event => setTableId(event.target.value)}><option value="">Choose a table (optional)</option>{tables.filter(table => ['open', 'reserved'].includes(table.status)).map(table => <option key={table.id} value={table.id}>Table {table.id} · {table.seats} seats</option>)}</select>}</div>
            <form className="promo-form" onSubmit={event => { event.preventDefault(); if (promo.trim().toUpperCase() === 'SPICE10') { setPromoApplied(true); setPromoMessage('10% discount applied!'); } else { setPromoApplied(false); setPromoMessage('Try the code SPICE10 for 10% off.'); } }}><label htmlFor="promo-code">Have a little treat?</label><div><input id="promo-code" value={promo} onChange={event => setPromo(event.target.value)} placeholder="Enter promo code" /><button type="submit">Apply</button></div>{promoMessage && <small role="status">{promoMessage}</small>}</form>
            {promoApplied && <div className="summary-row promo-savings"><span>SPICE10 savings</span><strong>−₹{discount.toFixed(2)}</strong></div>}
            <div className="summary-total"><span>Total</span><strong>₹{payableTotal.toFixed(2)}</strong></div>
            <button className="place-order-button" type="button" onClick={placeOrder}>Place my order <span>→</span></button>
            <p className="secure-note">Prepared with care. Served with love.</p>
          </aside>
        </div>
      )}
      {showPopup && <Modal title="Order placed successfully!" onClose={() => setShowPopup(false)}><p>Your order has been added to Kitchen View.</p></Modal>}
    </section>
  );
}
