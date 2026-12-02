import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart,
  Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles,
  Star, Trash2, Truck, X, ShieldCheck, RotateCcw, Instagram, Facebook,
  CreditCard, PackageCheck
} from 'lucide-react';

const products = [
  { id: 1, name: 'Cloud Knit Throw', category: 'Home', price: 2490, oldPrice: 2990, rating: 4.9, reviews: 128, badge: 'BESTSELLER', color: 'Sand', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85', description: 'A soft, textured layer made for slow mornings and cosy evenings.' },
  { id: 2, name: 'Everyday Ceramic Set', category: 'Home', price: 1890, oldPrice: null, rating: 4.8, reviews: 86, badge: 'NEW', color: 'Ivory', image: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85', description: 'Minimal ceramic pieces that make the everyday feel special.' },
  { id: 3, name: 'Studio Carry Tote', category: 'Accessories', price: 1290, oldPrice: null, rating: 4.7, reviews: 204, badge: '', color: 'Natural', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', description: 'A roomy, durable everyday tote with a clean silhouette.' },
  { id: 4, name: 'Sculpted Glass Bottle', category: 'Lifestyle', price: 990, oldPrice: 1190, rating: 4.8, reviews: 73, badge: '−17%', color: 'Clear', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85', description: 'A simple hydration essential designed to go everywhere.' },
  { id: 5, name: 'Essential Desk Lamp', category: 'Home', price: 3490, oldPrice: null, rating: 4.9, reviews: 61, badge: 'POPULAR', color: 'Black', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', description: 'Warm, focused light with a timeless, understated profile.' },
  { id: 6, name: 'Weekend Leather Wallet', category: 'Accessories', price: 2190, oldPrice: null, rating: 4.6, reviews: 49, badge: '', color: 'Chestnut', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85', description: 'A compact wallet with considered details and everyday utility.' },
  { id: 7, name: 'Calm Morning Candle', category: 'Lifestyle', price: 790, oldPrice: null, rating: 4.8, reviews: 157, badge: 'FAN FAVOURITE', color: 'Cream', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', description: 'A gentle, warm scent to reset your space and your day.' },
  { id: 8, name: 'Minimal Travel Pouch', category: 'Accessories', price: 1490, oldPrice: 1690, rating: 4.7, reviews: 92, badge: '−12%', color: 'Olive', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', description: 'Keep your small essentials organised, at home or away.' },
];

const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

function App() {
  const [cart, setCart] = useState(() => readStore('nova-cart', []));
  const [wishlist, setWishlist] = useState(() => readStore('nova-wishlist', []));
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => localStorage.setItem('nova-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('nova-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const visibleProducts = useMemo(() => {
    let list = products.filter(p =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === 'price-low') list = [...list].sort((a,b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a,b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a,b) => b.rating - a.rating);
    return list;
  }, [category, query, sort]);

  const cartCount = cart.reduce((n, item) => n + item.qty, 0);
  const subtotal = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 2999 ? 0 : 99;

  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...current, { ...product, qty: 1 }];
    });
    setToast(`${product.name} added to bag`);
  };
  const changeQty = (id, amount) => setCart(current => current.map(item => item.id === id ? { ...item, qty: item.qty + amount } : item).filter(item => item.qty > 0));
  const toggleWish = (id) => {
    setWishlist(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
    setToast(wishlist.includes(id) ? 'Removed from wishlist' : 'Saved to wishlist');
  };
  const goToShop = () => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="app-shell">
      <div className="announcement">A little something extra — free shipping on orders over ₹2,999 <span>✳</span></div>
      <header className="header">
        <button className="icon-btn mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Open menu"><Menu size={21}/></button>
        <a className="brand" href="#" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>nova<span>.</span></a>
        <nav className={mobileMenu ? 'nav open' : 'nav'}>
          <a href="#shop" onClick={() => setMobileMenu(false)}>Shop all</a>
          <a href="#shop" onClick={() => {setCategory('Home'); setMobileMenu(false)}}>Home</a>
          <a href="#shop" onClick={() => {setCategory('Accessories'); setMobileMenu(false)}}>Accessories</a>
          <a href="#story" onClick={() => setMobileMenu(false)}>Our story</a>
        </nav>
        <div className="header-actions">
          <label className="header-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value); goToShop()}} placeholder="Search products"/></label>
          <button className="icon-btn wishlist-head" onClick={() => {setCategory('All'); setQuery(''); goToShop(); setToast(`${wishlist.length} saved item${wishlist.length===1?'':'s'} in your wishlist`)}} aria-label="Wishlist"><Heart size={20}/><span className="tiny-count">{wishlist.length}</span></button>
          <button className="bag-btn" onClick={() => setCartOpen(true)}><ShoppingBag size={19}/><span>Bag</span><b>{cartCount}</b></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> THOUGHTFUL FINDS. EVERYDAY JOY.</div>
            <h1>Make room for<br/><em>the good</em> things.</h1>
            <p>Considered essentials for the way you live, work, unwind and everything in between.</p>
            <div className="hero-buttons"><button className="primary-btn" onClick={goToShop}>Explore the collection <ArrowUpRight size={17}/></button><a href="#story" className="text-link">A little about us <ArrowRight size={15}/></a></div>
            <div className="hero-note"><div className="avatar-stack"><span>✳</span><span>n</span><span>♡</span></div><span>Loved by 2,000+ happy customers</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image"></div>
            <div className="hero-sticker"><Sparkles size={17}/><span>Good things<br/>live here.</span></div>
            <div className="hero-caption"><span>01 / 03</span><span>THE SLOW LIVING EDIT</span></div>
          </div>
        </section>

        <section className="benefits">
          <div><Truck/><span><b>Free shipping</b><small>On orders above ₹2,999</small></span></div>
          <div><ShieldCheck/><span><b>Thoughtfully made</b><small>Quality you can count on</small></span></div>
          <div><RotateCcw/><span><b>Easy returns</b><small>7-day return window</small></span></div>
          <div><CreditCard/><span><b>Secure checkout</b><small>Safe & simple payments</small></span></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><div className="eyebrow">THE NOVA EDIT</div><h2>Find your <em>favourites.</em></h2><p>Useful things. Beautifully considered.</p></div>
            <a href="#shop" className="text-link desktop-link" onClick={() => {setCategory('All');setQuery('')}}>View all products <ArrowRight size={16}/></a>
          </div>
          <div className="shop-toolbar">
            <div className="category-tabs">
              {['All','Home','Accessories','Lifestyle'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}
            </div>
            <label className="sort-select"><SlidersHorizontal size={15}/><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14}/></label>
          </div>
          {visibleProducts.length ? <div className="product-grid">
            {visibleProducts.map(p=><article className="product-card" key={p.id}>
              <div className="product-image-wrap">
                <img src={p.image} alt={p.name} loading="lazy"/>
                {p.badge && <span className="product-badge">{p.badge}</span>}
                <button className={`heart-btn ${wishlist.includes(p.id)?'hearted':''}`} onClick={()=>toggleWish(p.id)} aria-label="Save to wishlist"><Heart size={18} fill={wishlist.includes(p.id)?'currentColor':'none'}/></button>
                <button className="quick-add" onClick={()=>addToCart(p)}>Quick add <Plus size={15}/></button>
              </div>
              <div className="product-meta"><span>{p.category}</span><span className="rating"><Star size={12} fill="currentColor"/> {p.rating} <small>({p.reviews})</small></span></div>
              <h3>{p.name}</h3>
              <div className="price-row"><div><b>{money(p.price)}</b>{p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div><span>{p.color}</span></div>
            </article>)}
          </div> : <div className="empty-results"><Search size={25}/><h3>No products found</h3><p>Try another search or choose a different category.</p><button className="outline-btn" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}
          <div className="collection-bottom"><span>Showing {visibleProducts.length} of {products.length} thoughtful finds</span><button className="outline-btn" onClick={()=>{setCategory('All');setQuery('');setSort('featured')}}>Explore all <ArrowRight size={15}/></button></div>
        </section>

        <section className="editorial" id="story">
          <div className="editorial-image"></div>
          <div className="editorial-copy"><div className="eyebrow">A NOTE FROM NOVA</div><h2>Less, but a little <em>lovelier.</em></h2><p>We believe the things you bring into your life should earn their place. That's why we look for thoughtful design, useful details and quality that feels good every day.</p><a className="text-link" href="#shop">Get to know our edit <ArrowRight size={16}/></a><div className="signature">the nova team<span>✳</span></div></div>
        </section>

        <section className="newsletter">
          <div><div className="eyebrow">THE GOOD MAIL</div><h2>A little joy in<br/><em>your inbox.</em></h2><p>New finds, thoughtful notes and 10% off your first order.</p></div>
          <form onSubmit={e=>{e.preventDefault();if(email.includes('@')){setSubscribed(true);setEmail('')}}} className="newsletter-form">
            {subscribed ? <div className="success-message"><Check/> You're on the list. Welcome to NOVA!</div> : <><label htmlFor="email">Your email address</label><div className="email-field"><input id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><button type="submit" aria-label="Subscribe"><ArrowRight/></button></div><small>By subscribing, you agree to receive occasional updates from us.</small></>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top"><div><a className="brand footer-brand" href="#">nova<span>.</span></a><p>Everyday essentials, a little more considered.</p><div className="socials"><a href="#shop" aria-label="Instagram"><Instagram size={17}/></a><a href="#shop" aria-label="Facebook"><Facebook size={17}/></a></div></div><div className="footer-links"><div><b>Explore</b><a href="#shop">Shop all</a><a href="#shop">Home</a><a href="#shop">Accessories</a></div><div><b>Help</b><a href="#footer">Contact us</a><a href="#footer">Shipping & returns</a><a href="#footer">FAQs</a></div><div><b>Say hello</b><a href="mailto:hello@nova.example">hello@nova.example</a><span>Mon–Fri, 9am–6pm IST</span></div></div></div>
        <div className="footer-bottom" id="footer"><span>© 2026 NOVA. Made for everyday living.</span><span>Privacy · Terms · India / INR ₹</span></div>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer">
        <div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <small>({cartCount})</small></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)} aria-label="Close cart"><X/></button></div>
        {cart.length ? <>
          <div className="shipping-progress"><p>{subtotal>=2999?'You unlocked free shipping!':`You're ${money(2999-subtotal)} away from free shipping`}</p><div><span style={{width:`${Math.min(100,subtotal/2999*100)}%`}}/></div></div>
          <div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><b>{item.name}</b><small>{item.color}</small><strong>{money(item.price)}</strong><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>setCart(c=>c.filter(x=>x.id!==item.id))} aria-label="Remove item"><Trash2 size={16}/></button></div>)}</div>
          <div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Shipping</span><b>{shipping===0?'Free':money(shipping)}</b></div><div className="total"><span>Total</span><b>{money(subtotal+shipping)}</b></div><button className="primary-btn checkout-btn" onClick={()=>{setCartOpen(false);setCheckoutOpen(true);setOrderPlaced(false)}}>Continue to checkout <ArrowRight size={17}/></button><p><ShieldCheck size={14}/> Secure checkout · Taxes included where applicable</p></div>
        </> : <div className="empty-cart"><div className="empty-bag"><ShoppingBag size={28}/></div><h3>Your bag is taking a break.</h3><p>Find something lovely to bring home.</p><button className="primary-btn" onClick={()=>{setCartOpen(false);goToShop()}}>Explore the collection <ArrowRight size={16}/></button></div>}
      </aside></div>}

      {checkoutOpen && <div className="overlay modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCheckoutOpen(false)}}><div className="checkout-modal">
        <div className="drawer-head"><div><span className="eyebrow">ALMOST YOURS</span><h2>{orderPlaced?'Order received':'Checkout'}</h2></div><button className="icon-btn" onClick={()=>setCheckoutOpen(false)}><X/></button></div>
        {orderPlaced ? <div className="order-success"><div><PackageCheck size={34}/></div><h3>Thank you for your order!</h3><p>This is a demo checkout. No payment has been taken.</p><button className="primary-btn" onClick={()=>{setCart([]);setCheckoutOpen(false)}}>Continue shopping <ArrowRight size={16}/></button></div> : <form className="checkout-form" onSubmit={e=>{e.preventDefault();setOrderPlaced(true)}}><p className="demo-note">Demo checkout — enter any details to preview the order confirmation. No payment is processed.</p><label>Contact email<input type="email" required placeholder="you@example.com"/></label><label>Full name<input required placeholder="Your name"/></label><label>Delivery address<input required placeholder="House no., street, area"/></label><div className="form-row"><label>City<input required placeholder="City"/></label><label>PIN code<input required pattern="[0-9]{6}" placeholder="6-digit PIN"/></label></div><label>Payment method<select><option>Cash on delivery (demo)</option><option>UPI (demo)</option><option>Card (demo)</option></select></label><div className="checkout-total"><span>Total payable</span><b>{money(subtotal+shipping)}</b></div><button className="primary-btn checkout-btn" type="submit">Place demo order <ArrowRight size={16}/></button></form>}
      </div></div>}
      {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    </div>
  );
}

export default App;