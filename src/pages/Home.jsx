import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const highlights = [
  { icon: '✳', title: 'A menu worth exploring', text: 'Fresh favourites, rich spices, and something for every craving.', link: '/menu', action: 'Explore the menu' },
  { icon: '◷', title: 'A smoother meal', text: 'Keep your order, kitchen updates, and bill together in one place.', link: '/order', action: 'Your order' },
  { icon: '⌘', title: 'Made for sharing', text: 'Settle in, choose your dishes, and let us take care of the rest.', link: '/tables', action: 'Find your table' },
];

export default function Home() {
  const { itemCount, total } = useCart();

  return (
    <section className="page active-page home-page" id="home">
      <div className="banner home-hero">
        <div className="home-hero-copy">
          <span className="home-kicker"><i /> A LITTLE SPICE. A LOT OF SOUL.</span>
          <h1>Come hungry.<br /><em>Leave happy.</em></h1>
          <p>Gather around for bold flavours, familiar comforts, and a table that always has room for one more.</p>
          <div className="home-hero-actions">
            <Link className="btn-primary" to="/menu">Explore the menu <span>↗</span></Link>
            <span className="home-open-note"><i /> FRESHLY PREPARED, EVERY DAY</span>
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>SPICE<br />ROUTE</span><b>✳</b><small>GOOD FOOD, GOOD MOOD</small></div>
        <div className="hero-caption">A neighbourhood table with a little extra warmth.</div>
      </div>

      <div className="home-section-heading">
        <div><span className="home-kicker">THE SPICE ROUTE EXPERIENCE</span><h2>Made for good moments.</h2></div>
        <span className="home-heading-mark">✳</span>
      </div>

      <div className="home-info-cards">
        {highlights.map((item, index) => (
          <Link className="info-card home-feature" to={item.link} key={item.title} style={{ animationDelay: `${index * 90}ms` }}>
            <span className="feature-icon">{item.icon}</span>
            <span className="feature-index">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="feature-action">{item.action}<b>↗</b></span>
          </Link>
        ))}
      </div>

      <section className="home-cart-card" aria-label="Cart summary">
        <div className="home-cart-copy">
          <span className="home-kicker">YOUR TABLE, YOUR CALL</span>
          <h2>{itemCount ? 'Looking delicious already.' : 'Your next favourite is waiting.'}</h2>
          <p>{itemCount ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your cart` : 'Pick a dish from the menu and we’ll get things started.'}</p>
        </div>
        <div className="home-cart-total"><span>ORDER TOTAL</span><strong>₹{total.toFixed(2)}</strong></div>
        <Link to={itemCount ? '/order' : '/menu'} className="btn-primary home-review-button">{itemCount ? 'Review order' : 'Browse menu'} <span>→</span></Link>
      </section>
    </section>
  );
}
