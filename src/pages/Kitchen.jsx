import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';

const courses = ['Starter', 'Main Course', 'Dessert', 'Drinks'];
const nextStatus = { Queued: 'Preparing', Preparing: 'Ready', Ready: 'Completed' };

export default function Kitchen() {
  const { cartItems } = useCart();
  const { orders, setOrders } = useRestaurant();
  const [filter, setFilter] = useState('All');
  const activeOrders = orders.filter(order => (order.status || 'Queued') !== 'Completed');
  const visibleOrders = orders.filter(order => filter === 'All' || (order.status || 'Queued') === filter);

  function advanceOrder(id) {
    setOrders(current => current.map(order => order.id === id ? { ...order, status: nextStatus[order.status || 'Queued'] } : order));
  }

  return (
    <section className="page active-page kitchen-page">
      <div className="ops-heading"><div><span className="ops-kicker">BACK OF HOUSE</span><h1 className="page-title">Kitchen pass</h1><p>Every plate, moving with care.</p></div><div className="ops-live"><i /> SERVICE LIVE</div></div>
      <div className="kitchen-overview"><div><span>ACTIVE TICKETS</span><strong>{activeOrders.length.toString().padStart(2, '0')}</strong></div><div><span>IN THE CURRENT CART</span><strong>{cartItems.reduce((sum, item) => sum + item.qty, 0).toString().padStart(2, '0')}</strong></div><Link to="/menu">+ Add dishes</Link></div>
      <div className="kitchen-section-heading"><div><span className="ops-kicker">LIVE PREVIEW</span><h2>Current cart</h2></div><span className="kitchen-live-dot"><i /> Updates as dishes are added</span></div>
      <div className="kitchen-grid">{courses.map((course, index) => { const items = cartItems.filter(item => item.course === course); return <article className="kitchen-column" key={course} style={{ animationDelay: `${index * 70}ms` }}><div className="course-heading"><span className="course-number">0{index + 1}</span><h3>{course}</h3><span className="course-count">{items.length}</span></div>{items.length ? items.map(item => <div className="kitchen-item" key={item.id}><img src={item.image} alt=""/><span>{item.name}</span><strong>× {item.qty}</strong></div>) : <p className="kitchen-empty">No dishes on this station</p>}</article>; })}</div>
      <div className="kitchen-section-heading placed-heading"><div><span className="ops-kicker">TICKET RAIL</span><h2>Placed orders</h2></div><div className="ticket-filters">{['All', 'Queued', 'Preparing', 'Ready', 'Completed'].map(item => <button type="button" key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
      {!visibleOrders.length ? <div className="no-tickets"><span>✦</span><h3>Clear pass, happy kitchen.</h3><p>New orders will appear here as soon as they are placed.</p></div> : <div className="ticket-list">{visibleOrders.map((order, index) => { const status = order.status || 'Queued'; return <article className={`ticket-card ticket-${status.toLowerCase()}`} key={order.id} style={{ animationDelay: `${index * 60}ms` }}><div className="ticket-top"><div><span className="ticket-number">TICKET #{String(order.id).slice(-5)}</span><h3>{order.tableId ? `Table ${order.tableId}` : order.fulfilment || 'Takeaway'}</h3><small>{order.createdAt}</small></div><span className="ticket-status">{status}</span></div><div className="ticket-foods">{order.items.map(item => <div key={item.id}><span>{item.name}</span><strong>× {item.qty}</strong></div>)}</div>{order.notes && <p className="ticket-note">Kitchen note: {order.notes}</p>}<div className="ticket-bottom"><strong>₹{order.total.toFixed(2)}</strong>{status !== 'Completed' && <button type="button" onClick={() => advanceOrder(order.id)}>{status === 'Queued' ? 'Start preparing' : status === 'Preparing' ? 'Mark ready' : 'Complete ticket'} <span>→</span></button>}</div></article>; })}</div>}
    </section>
  );
}
