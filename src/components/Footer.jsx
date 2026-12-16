import { useState } from 'react';
import { Link } from 'react-router-dom';

const information = [
  ['About us', 'Spice Route brings regional favourites and comforting classics to one welcoming table. Every dish is prepared to order with care.'],
  ['Terms of service', 'Orders placed on this demo site are for demonstration. Prices, availability, and offers may change. Final order details are shown before an order is placed.'],
  ['Privacy', 'Your details stay in this browser demo. No account or newsletter information is sent to a server.'],
  ['Food & allergens', 'Please tell the restaurant about allergies before ordering. Dishes may be prepared in kitchens that handle common allergens.']
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block"><Link className="footer-brand" to="/">SPICE ROUTE <span>✳</span></Link><p>A little spice. A lot of soul.</p><a className="footer-phone" href="tel:+910000000000">Call us <strong>+91 00000 00000</strong></a></div>
        <div className="footer-links"><span className="footer-heading">GOOD TO KNOW</span>{information.map(([title, copy]) => <details key={title} className="footer-info"><summary>{title}<span>+</span></summary><p>{copy}</p></details>)}</div>
        <div className="footer-news"><span className="footer-heading">A NOTE FROM OUR KITCHEN</span><p>Occasional specials, seasonal favourites, and good things from our table.</p><form onSubmit={handleSubscribe}><label className="sr-only" htmlFor="footer-email">Email address</label><input id="footer-email" type="email" required placeholder="Your email address" value={email} onChange={event => setEmail(event.target.value)} /><button type="submit">Join us <span>→</span></button></form>{subscribed && <small className="subscribe-success" role="status">You’re on the list. See you at the table!</small>}</div>
      </div>
      <div className="footer-bottom"><span>© 2026 Spice Route Restaurant. All rights reserved.</span><Link to="/">HOME ↑</Link><span className="footer-made">Made with care <b>✦</b></span></div>
    </footer>
  );
}
