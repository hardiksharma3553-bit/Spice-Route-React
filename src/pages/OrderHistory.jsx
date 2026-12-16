import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRestaurant } from '../context/RestaurantContext';

export default function OrderHistory() {
  const { orders } = useRestaurant();
  const [printingId, setPrintingId] = useState(null);
  const sortedOrders = [...orders].reverse();

  function printReceipt(id) {
    setPrintingId(id);
    window.setTimeout(() => window.print(), 80);
    window.addEventListener('afterprint', () => setPrintingId(null), { once: true });
  }

  return <section className="page active-page history-page"><div className="history-heading"><div><span className="ops-kicker">YOUR SPICE ROUTE JOURNEY</span><h1 className="page-title">Order history</h1><p>Past favourites and receipts, all in one place.</p></div><span className="history-count">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span></div>
    {!sortedOrders.length ? <div className="history-empty"><span>✳</span><h2>Your next favourite is still out there.</h2><p>Once you place an order, its details and receipt will be saved here.</p><Link to="/menu" className="btn-primary">Explore the menu →</Link></div> : <div className="history-list">{sortedOrders.map((order, index) => <article className={`history-card ${printingId && printingId !== order.id ? 'print-hidden' : ''}`} key={order.id} style={{ animationDelay: `${index * 70}ms` }}><div className="history-card-top"><div><span className="history-id">ORDER #{String(order.id).slice(-6)}</span><h2>{order.fulfilment || 'Restaurant order'}{order.tableId ? ` · Table ${order.tableId}` : ''}</h2><time>{order.createdAt}</time></div><strong className="history-total">₹{order.total.toFixed(2)}</strong></div><div className="history-items">{order.items.map(item => <div key={item.id}><span>{item.name}</span><span>× {item.qty}</span><strong>₹{(item.price * item.qty).toFixed(2)}</strong></div>)}</div>{order.notes && <p className="history-note">Kitchen note: {order.notes}</p>}<div className="receipt-footer"><span>{order.items.reduce((sum, item) => sum + item.qty, 0)} items · {order.status || 'Order placed'}</span><button type="button" onClick={() => printReceipt(order.id)}>Print receipt <span>↗</span></button></div></article>)}</div>}
  </section>;
}
