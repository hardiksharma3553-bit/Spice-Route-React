import { useState } from 'react';

export default function FoodCard({ item, onAdd, onDetails, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className="food-card" style={{ animationDelay: `${Math.min(index % 12, 11) * 35}ms` }}>
      <div className={`food-image ${imageFailed ? 'image-fallback' : ''}`}>
        {!imageFailed ? <img src={item.image} alt={item.name} loading="lazy" onError={event => { if (item.fallbackImage && event.currentTarget.src !== new URL(item.fallbackImage, window.location.href).href) event.currentTarget.src = item.fallbackImage; else setImageFailed(true); }} /> : <span aria-hidden="true">✳</span>}
        <span className={`food-diet-badge ${item.veg ? 'is-veg' : 'is-nonveg'}`}><i />{item.veg ? 'VEG' : 'NON-VEG'}</span>
        {item.tag && <span className={`food-tag ${item.tag.toLowerCase()}`}>{item.tag === 'Hot' ? 'HOT' : 'TRENDING'}</span>}
      </div>
      <div className="food-card-body">
        <div className="food-header"><span className="food-name">{item.name}</span><span className="food-price">₹{item.price}</span></div>
        <div className="food-rating"><span>★★★★★</span><b>{item.rating || '4.7'}</b><small>({item.reviews || 128} reviews)</small></div>
        <p className="food-desc">{item.description}</p>
        <div className="food-footer"><button className="details-link" type="button" onClick={() => onDetails(item)}>View details <span>↗</span></button><button className="add-btn" type="button" onClick={() => onAdd(item.id)}>Add <span>+</span></button></div>
      </div>
    </article>
  );
}
