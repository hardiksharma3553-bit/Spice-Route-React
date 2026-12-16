import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { menuData, categories } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import FoodCard from '../components/FoodCard';

const guestReviews = [
  'Beautifully balanced spices and a generous portion.',
  'Fresh, comforting, and full of flavour. We will order it again.',
  'The texture and seasoning were just right.',
  'A lovely dish to share with the table.',
  'Arrived warm and tasted freshly prepared.'
];

function withGuestDetails(item) {
  const dishText = `${item.name} ${item.description}`.toLowerCase();
  const spiceLevel = /chilli|chili|chettinad|vindaloo|jaljeera|masala papad/.test(dishText) ? 'Hot' : /tikka|rogan|manchurian|masala|achari|pepper|spiced/.test(dishText) ? 'Medium' : 'Mild';
  return {
    ...item,
    rating: (4.1 + ((item.id * 17) % 9) / 10).toFixed(1),
    reviews: 37 + ((item.id * 31) % 390),
    serves: item.category === 'Breads' ? '1 bread' : '1–2 people',
    spiceLevel,
    popularity: (item.id * 37) % 100,
    review: guestReviews[item.id % guestReviews.length]
  };
}

export default function Menu() {
  const [category, setCategory] = useState('All');
  const [diet, setDiet] = useState('All');
  const [search, setSearch] = useState('');
  const [spice, setSpice] = useState('Any spice');
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState('Popular');
  const [details, setDetails] = useState(null);
  const [activePhoto, setActivePhoto] = useState('');
  const [added, setAdded] = useState(null);
  const enrichedMenu = useMemo(() => menuData.map(withGuestDetails), []);
  const { addToCart } = useCart();
  const { notify } = useRestaurant();

  const filteredMenu = useMemo(() => enrichedMenu.filter(item =>
    (category === 'All' || item.category === category) &&
    (diet === 'All' || (diet === 'Veg' ? item.veg : !item.veg)) &&
    item.price <= maxPrice &&
    (spice === 'Any spice' || item.spiceLevel === spice) &&
    `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => sort === 'Price: low to high' ? a.price - b.price : sort === 'Price: high to low' ? b.price - a.price : sort === 'Top rated' ? Number(b.rating) - Number(a.rating) : b.reviews - a.reviews), [category, diet, search, maxPrice, spice, sort, enrichedMenu]);

  function handleAdd(id) {
    addToCart(id);
    setAdded(id);
    window.setTimeout(() => setAdded(null), 900);
    notify('A lovely choice — added to your order');
  }

  function productPhoto(item, view = 0) {
    const baseIndex = Number(item.image.match(/dish-(\d+)\.jpg$/)?.[1] || 1);
    const imageIndex = ((baseIndex - 1 + view) % 112) + 1;
    return `/images/dishes/dish-${String(imageIndex).padStart(3, '0')}.jpg`;
  }

  return (
    <section className="page active-page menu-page" id="menu">
      <div className="menu-heading">
        <div><span className="menu-kicker">FRESH FROM OUR KITCHEN</span><h1 className="page-title">The Menu</h1><p>Find your next favourite, from first bite to last sip.</p></div>
        <span className="menu-count">{menuData.length}<small> kitchen favourites</small></span>
      </div>
      <div className="menu-controls">
        <label className="menu-search">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          <input type="search" placeholder="Search dishes and ingredients..." value={search} onChange={event => setSearch(event.target.value)} />
          {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">×</button>}
        </label>
        <div className="menu-filter-row">
          <div className="category-filters" aria-label="Menu categories">
            {categories.map(item => <button type="button" key={item} className={`filter-btn ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="diet-filters" aria-label="Dietary preference">
            <button type="button" className={`diet-btn diet-all ${diet === 'All' ? 'active' : ''}`} onClick={() => setDiet('All')}>All dishes</button>
            <button type="button" className={`diet-btn veg-btn ${diet === 'Veg' ? 'active' : ''}`} onClick={() => setDiet(diet === 'Veg' ? 'All' : 'Veg')}><i /> VEG</button>
            <button type="button" className={`diet-btn nonveg-btn ${diet === 'Non-Veg' ? 'active' : ''}`} onClick={() => setDiet(diet === 'Non-Veg' ? 'All' : 'Non-Veg')}><i /> NON-VEG</button>
          </div>
        </div>
        <div className="advanced-menu-filters"><label>SPICE TOLERANCE<select value={spice} onChange={event => setSpice(event.target.value)}><option>Any spice</option><option>Mild</option><option>Medium</option><option>Hot</option></select></label><label className="price-filter">MAX PRICE <strong>₹{maxPrice}</strong><input type="range" min="50" max="500" step="10" value={maxPrice} onChange={event => setMaxPrice(Number(event.target.value))} /></label><label>SORT BY<select value={sort} onChange={event => setSort(event.target.value)}><option>Popular</option><option>Top rated</option><option>Price: low to high</option><option>Price: high to low</option></select></label></div>
      </div>
      <div className="menu-results"><span>{filteredMenu.length} dishes</span>{(category !== 'All' || diet !== 'All' || search || spice !== 'Any spice' || maxPrice !== 500) && <button type="button" onClick={() => { setCategory('All'); setDiet('All'); setSearch(''); setSpice('Any spice'); setMaxPrice(500); setSort('Popular'); }}>Clear filters</button>}</div>
      {filteredMenu.length === 0 ? <div className="menu-empty"><span>✳</span><h2>No dishes found</h2><p>Try another dish name or clear your filters.</p></div> : <div className="menu-grid">{filteredMenu.map((item, index) => { const detailsItem = withGuestDetails(item); return <FoodCard key={item.id} item={{ ...detailsItem, tag: index % 7 === 0 ? 'Hot' : index % 5 === 0 ? 'Trending' : '' }} onAdd={handleAdd} onDetails={selected => { setDetails(selected); setActivePhoto(productPhoto(selected, 0)); }} index={index} />; })}</div>}
      {added !== null && <div className="cart-feedback" role="status">Added to cart <span>✓</span></div>}
      {details && createPortal(<div className="dish-overlay" onClick={() => setDetails(null)}><section className="dish-detail" role="dialog" aria-modal="true" aria-label={`${details.name} details`} onClick={event => event.stopPropagation()}>
        <button className="detail-back" type="button" onClick={() => setDetails(null)}>← <span>BACK TO MENU</span></button>
        <div className="detail-gallery"><img className="detail-main-photo" src={activePhoto || details.image} alt={details.name} /><div className="gallery-thumbs">{[0, 1, 2].map(index => { const photo = productPhoto(details, index); return <button className={photo === (activePhoto || details.image) ? 'selected' : ''} type="button" key={`${details.id}-${index}`} onClick={() => setActivePhoto(photo)}><img src={photo} alt={`${details.name} gallery view ${index + 1}`} /></button>; })}</div></div>
        <div className="detail-copy"><span className="menu-kicker">{details.category.toUpperCase()} · SPICE ROUTE</span><h2>{details.name}</h2><div className="detail-rating"><span>★★★★★</span> {details.rating} <small>· {details.reviews} guest reviews</small></div><p>{details.description} Prepared fresh with carefully selected ingredients and our signature blend of spices.</p><div className="detail-facts"><div><small>GUEST RATING</small><strong>{details.rating} <span>★</span></strong></div><div><small>SERVES</small><strong>{details.serves || '1–2 people'}</strong></div><div><small>PREP TIME</small><strong>15–20 min</strong></div></div><blockquote className="detail-review">“{details.review}”<small>— Spice Route guest</small></blockquote><button className="detail-add" type="button" onClick={() => { handleAdd(details.id); setDetails(null); }}>ADD TO CART · ₹{details.price}</button></div>
      </section></div>, document.body)}
    </section>
  );
}
