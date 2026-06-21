import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { ShoppingCart, X, Search, Star, Plus, Minus, Check, Loader2 } from 'lucide-react';

const SONY_IMG =
  'data:image/jpeg;base64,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';

const PRODUCTS = [
  { id: 1, name: 'Sony WH-1000XM5 Headphones', category: 'Headphones', image: SONY_IMG, originalPrice: 32990, price: 24990, rating: 4.8 },
  { id: 2, name: 'Bose QuietComfort 45', category: 'Headphones', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSinfXUwUXzyB5hcyJyAaWNA9r5AHfYmgBAog&s', originalPrice: 29900, price: 22400, rating: 4.4 },
  { id: 3, name: 'Apple AirPods Pro 2', category: 'Headphones', image: 'https://isensestore.in/uploads/products/1762413699_AirPods-Pro-2nd-generation__1__jpg', originalPrice: 26900, price: 19900, rating: 4.9 },
  { id: 4, name: 'Apple Watch Series 9', category: 'Smartwatches', image: 'https://m.media-amazon.com/images/I/41H9HdpwLRL._QL92_SH45_SX240_SY220_CR,0,0,240,220_.jpg', originalPrice: 44900, price: 41900, rating: 4.7 },
  { id: 5, name: 'Samsung Galaxy Watch 6', category: 'Smartwatches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', originalPrice: 29999, price: 26499, rating: 4.3 },
  { id: 6, name: 'Fitbit Versa 4', category: 'Smartwatches', image: 'https://www.shutterstock.com/image-photo/shenzhen-china-july-2023-galaxy-260nw-2341360407.jpg', originalPrice: 21999, price: 17999, rating: 4.1 },
  { id: 7, name: 'MacBook Air M2', category: 'Laptops', image: 'https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/2023/06/apple-macbook-air-17.jpg?w=1600&h=900&fit=crop', originalPrice: 119900, price: 109900, rating: 4.8 },
  { id: 8, name: 'Dell XPS 13', category: 'Laptops', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3HYwTmY0aMu6bybf1Gz0qWuC26YdZj4oEVw&s', originalPrice: 149990, price: 129990, rating: 4.6 },
  { id: 9, name: 'ASUS ROG Strix G15', category: 'Laptops', image: 'https://dlcdnwebimgs.asus.com/files/media/8b74e7ee-b66a-4420-894e-3c3b980312ee/v2/img/design/color/strix-g-2022-green.png', originalPrice: 124990, price: 109990, rating: 4.2 },
  { id: 10, name: 'Spigen Rugged Armor Case', category: 'Accessories', image: 'https://m.media-amazon.com/images/I/71Gh0VOQtlL.jpg', originalPrice: 2499, price: 1799, rating: 4.7 },
  { id: 11, name: 'OtterBox Defender', category: 'Accessories', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc_-X_Jbjn6IEe0mPIG0eYcXEcWL-okU7uUQ&s', originalPrice: 4999, price: 3499, rating: 4.0 },
  { id: 12, name: 'Ringke Fusion Case', category: 'Accessories', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCWtH_pCp05SpJCvPMQWF8h3J67l60d9av-w&s', originalPrice: 1799, price: 1299, rating: 4.5 },
];

const CATEGORIES = ['All', 'Headphones', 'Smartwatches', 'Laptops', 'Accessories'];
const formatINR = (n) => '₹' + n.toLocaleString('en-IN');

function StarRating({ rating }) {
  const full = Math.round(rating);
  return (
    <div className="stars" aria-label={`Rating: ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className={i < full ? 'star-filled' : 'star-empty'} fill={i < full ? 'currentColor' : 'none'} />
      ))}
      <span className="rating-num">{rating.toFixed(1)}</span>
    </div>
  );
}

function ProductCard({ product, onAdd, status }) {
  const off = Math.round(100 - (product.price / product.originalPrice) * 100);
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="discount-badge">{off}% OFF</span>
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="price">
          <span className="original">{formatINR(product.originalPrice)}</span>
          <span className="current">{formatINR(product.price)}</span>
        </div>
        <StarRating rating={product.rating} />
      </div>
      <button
        className={`add-to-cart ${status === 'added' ? 'added' : ''}`}
        onClick={() => onAdd(product)}
        disabled={status === 'adding'}
        aria-label={`Add ${product.name} to cart`}
      >
        {status === 'adding' && (
          <>
            <Loader2 size={16} className="spin" /> Adding…
          </>
        )}
        {status === 'added' && (
          <>
            <Check size={16} /> Added
          </>
        )}
        {!status && 'Add to Cart'}
      </button>
    </article>
  );
}

function CartItemRow({ item, onUpdateQty }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p>{formatINR(item.price)}</p>
        <div className="qty-controls">
          <button className="qty-btn" onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease quantity">
            <Minus size={14} />
          </button>
          <span>{item.qty}</span>
          <button className="qty-btn" onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase quantity">
            <Plus size={14} />
          </button>
        </div>
      </div>
      <div className="cart-item-total">{formatINR(item.price * item.qty)}</div>
    </div>
  );
}

export default function TechGearHub() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [statusMap, setStatusMap] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [activeNav, setActiveNav] = useState('home');
  const [checkoutState, setCheckoutState] = useState('idle');
  const [toast, setToast] = useState(null);
  const storageReady = useRef(false);

  const heroRef = useRef(null);
  const productsRef = useRef(null);

  // Load saved cart from persistent artifact storage (replaces localStorage)
  useEffect(() => {
  const saved = localStorage.getItem('cart');
  if (saved) setCart(JSON.parse(saved));
  storageReady.current = true;
}, []);

  // Persist cart on every change, once initial load has happened
  useEffect(() => {
  if (!storageReady.current) return;
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);

  useEffect(() => {
    function onScroll() {
      const top = productsRef.current?.getBoundingClientRect().top ?? 999;
      setActiveNav(top < 120 ? 'products' : 'home');
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, category]);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((sum, i) => sum + i.qty * i.price, 0), [cart]);

  const addToCart = useCallback((product) => {
    setStatusMap((prev) => ({ ...prev, [product.id]: 'adding' }));
    setTimeout(() => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
        return [...prev, { ...product, qty: 1 }];
      });
      setStatusMap((prev) => ({ ...prev, [product.id]: 'added' }));
      setToast(`${product.name} added to cart`);
      setTimeout(() => {
        setStatusMap((prev) => {
          const next = { ...prev };
          delete next[product.id];
          return next;
        });
      }, 1100);
    }, 550);
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  }, []);

  function checkout() {
    if (cart.length === 0) return;
    setCheckoutState('done');
    setTimeout(() => {
      setCart([]);
      setCheckoutState('idle');
      setCartOpen(false);
    }, 1700);
  }

  function scrollToProducts() {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="tgh-root">
      <style>{`
        .tgh-root {
          --navy: #1e3a8a;
          --teal: #0d9488;
          --white: #ffffff;
          --light-gray: #f8fafc;
          --shadow: 0 4px 12px rgba(0,0,0,0.1);  
          --hover-shadow: 0 8px 24px rgba(0,0,0,0.18);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #334155;
          background: var(--light-gray);
          min-height: 100vh;
        }
        .tgh-root * { box-sizing: border-box; }
        .tgh-root img { max-width: 100%; display: block; }

        .tgh-root header {
          background: var(--navy);
          color: var(--white);
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: var(--shadow);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .tgh-root .logo { font-size: 1.6rem; font-weight: bold; letter-spacing: -0.02em; }
        .tgh-root nav { display: flex; align-items: center; gap: 1.25rem; }
        .tgh-root .nav-link {
          color: var(--white);
          text-decoration: none;
          background: none;
          border: none;
          font: inherit;
          cursor: pointer;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: background 0.3s ease;
        }
        .tgh-root .nav-link:hover, .tgh-root .nav-link.active { background: var(--teal); }

        .tgh-root .hero {
          background: linear-gradient(135deg, var(--navy), var(--teal));
          min-height: 440px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--white);
          padding: 3rem 1.5rem;
        }
        .tgh-root .hero-content h1 { font-size: 2.75rem; margin-bottom: 0.5rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.4); }
        .tgh-root .hero-sub { opacity: 0.9; margin-bottom: 2rem; font-size: 1.1rem; }
        .tgh-root .search-wrap { display: flex; width: 100%; max-width: 560px; margin: 0 auto; position: relative; }
        .tgh-root .search-icon { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #94a3b8; }
        .tgh-root .search-bar {
          flex: 1;
          padding: 1rem 1rem 1rem 2.75rem;
          font-size: 1.05rem;
          border: none;
          border-radius: 50px 0 0 50px;
          outline: none;
        }
        .tgh-root .cta-btn {
          padding: 1rem 1.75rem;
          font-size: 1.05rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 0 50px 50px 0;
          cursor: pointer;
          transition: filter 0.2s ease;
          white-space: nowrap;
        }
        .tgh-root .cta-btn:hover { filter: brightness(1.08); }

        .tgh-root .products { padding: 3.5rem 2rem; }
        .tgh-root .products h2 { text-align: center; font-size: 2.25rem; margin-bottom: 1.5rem; color: var(--navy); }
        .tgh-root .category-chips { display: flex; justify-content: center; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 2.5rem; }
        .tgh-root .chip {
          padding: 0.5rem 1.1rem;
          border-radius: 999px;
          border: 1.5px solid #cbd5e1;
          background: var(--white);
          color: #475569;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }
        .tgh-root .chip:hover { border-color: var(--teal); color: var(--teal); }
        .tgh-root .chip.active { background: var(--navy); border-color: var(--navy); color: var(--white); }

        .tgh-root .no-results { text-align: center; color: #64748b; padding: 2rem 0; }

        .tgh-root .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.75rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        .tgh-root .product-card {
          background: var(--white);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .tgh-root .product-card:hover { transform: translateY(-8px); box-shadow: var(--hover-shadow); }
        .tgh-root .product-image { position: relative; }
        .tgh-root .product-image img { width: 100%; height: 220px; object-fit: cover; }
        .tgh-root .discount-badge {
          position: absolute; top: 0.75rem; right: 0.75rem;
          background: #dc2626; color: var(--white);
          font-size: 0.75rem; font-weight: 700;
          padding: 0.25rem 0.55rem; border-radius: 6px;
        }
        .tgh-root .product-body { padding: 1rem 1rem 0.25rem; flex: 1; }
        .tgh-root .product-category { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--teal); font-weight: 600; }
        .tgh-root .product-card h3 { font-size: 1.15rem; color: var(--navy); margin: 0.25rem 0 0.5rem; }
        .tgh-root .price { margin-bottom: 0.5rem; }
        .tgh-root .original { text-decoration: line-through; color: #94a3b8; margin-right: 0.5rem; font-size: 0.92rem; }
        .tgh-root .current { font-size: 1.2rem; font-weight: 700; color: #0f172a; }
        .tgh-root .stars { display: flex; align-items: center; gap: 2px; color: #fbbf24; margin-bottom: 1rem; }
        .tgh-root .star-empty { color: #e2e8f0; }
        .tgh-root .rating-num { font-size: 0.8rem; color: #64748b; margin-left: 0.35rem; }
        .tgh-root .add-to-cart {
          width: 100%; padding: 0.85rem;
          background: var(--teal); color: var(--white);
          border: none; font-size: 0.95rem; font-weight: 600;
          cursor: pointer; transition: background 0.25s ease;
          display: flex; align-items: center; justify-content: center; gap: 0.4rem;
        }
        .tgh-root .add-to-cart:hover:not(:disabled) { background: #0f766e; }
        .tgh-root .add-to-cart:disabled { cursor: default; opacity: 0.85; }
        .tgh-root .add-to-cart.added { background: #16a34a; }
        .tgh-root .spin { animation: tgh-spin 0.8s linear infinite; }
        @keyframes tgh-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .tgh-root .cart-sidebar {
          position: fixed; top: 0; right: -420px;
          width: 400px; max-width: 100vw; height: 100vh;
          background: var(--white);
          box-shadow: -4px 0 20px rgba(0,0,0,0.2);
          transition: right 0.3s ease;
          z-index: 200; padding: 1.75rem; overflow-y: auto;
          display: flex; flex-direction: column;
        }
        .tgh-root .cart-sidebar.open { right: 0; }
        .tgh-root .cart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .tgh-root .cart-header h3 { color: var(--navy); }
        .tgh-root .close-cart { background: none; border: none; cursor: pointer; color: #64748b; display: flex; }
        .tgh-root .cart-items { flex: 1; }
        .tgh-root .empty-cart { color: #64748b; text-align: center; padding: 2rem 0; }
        .tgh-root .cart-item { display: flex; gap: 0.85rem; padding: 0.9rem 0; border-bottom: 1px solid #e2e8f0; align-items: center; }
        .tgh-root .cart-item img { width: 56px; height: 56px; object-fit: cover; border-radius: 6px; flex-shrink: 0; }
        .tgh-root .cart-item-details { flex: 1; }
        .tgh-root .cart-item-details h4 { font-size: 0.92rem; margin-bottom: 0.25rem; color: #1e293b; }
        .tgh-root .cart-item-details p { font-size: 0.85rem; color: #64748b; }
        .tgh-root .cart-item-total { font-size: 0.88rem; font-weight: 700; color: var(--navy); white-space: nowrap; }
        .tgh-root .qty-controls { display: flex; align-items: center; gap: 0.6rem; margin-top: 0.4rem; }
        .tgh-root .qty-btn {
          background: var(--light-gray); border: none; width: 26px; height: 26px;
          border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
        }
        .tgh-root .qty-btn:hover { background: #e2e8f0; }
        .tgh-root .cart-total { margin-top: 1.5rem; padding-top: 1.5rem; border-top: 2px solid var(--navy); text-align: center; }
        .tgh-root .checkout-btn {
          width: 100%; padding: 0.9rem; background: var(--navy); color: var(--white);
          border: none; font-size: 1.05rem; border-radius: 6px; cursor: pointer; margin-top: 0.75rem;
        }
        .tgh-root .checkout-btn:disabled { opacity: 0.5; cursor: default; }
        .tgh-root .checkout-btn:hover:not(:disabled) { filter: brightness(1.1); }
        .tgh-root .checkout-success { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 1rem; color: #16a34a; }
        .tgh-root .checkout-success p { color: #334155; font-size: 1rem; }

        .tgh-root .overlay {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0,0,0,0.5); opacity: 0; visibility: hidden;
          transition: opacity 0.3s ease; z-index: 150;
        }
        .tgh-root .overlay.active { opacity: 1; visibility: visible; }

        .tgh-root .toast {
          position: fixed; bottom: 1.5rem; right: 1.5rem;
          background: #0f172a; color: var(--white);
          padding: 0.85rem 1.25rem; border-radius: 8px;
          font-size: 0.9rem; box-shadow: var(--hover-shadow);
          z-index: 300;
        }

        .tgh-root footer { background: var(--navy); color: var(--white); padding: 2rem; text-align: center; }
        .tgh-root .footer-links { display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .tgh-root .footer-links a { color: var(--white); text-decoration: none; opacity: 0.9; }
        .tgh-root .footer-links a:hover { opacity: 1; text-decoration: underline; }

        @media (max-width: 768px) {
          .tgh-root header { flex-direction: column; gap: 0.75rem; padding: 1rem; }
          .tgh-root .hero-content h1 { font-size: 2rem; }
          .tgh-root .search-wrap { flex-direction: column; }
          .tgh-root .search-bar { border-radius: 25px; margin-bottom: 0.6rem; padding-left: 2.75rem; }
          .tgh-root .cta-btn { border-radius: 25px; }
          .tgh-root .cart-sidebar { width: 100%; right: -100%; }
        }
      `}</style>

      <header>
        <div className="logo">TechGear Hub</div>
        <nav aria-label="Main navigation">
          <a
            href="#home"
            className={`nav-link ${activeNav === 'home' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              heroRef.current?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Home
          </a>
          <a
            href="#products"
            className={`nav-link ${activeNav === 'products' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToProducts();
            }}
          >
            Products
          </a>
          <button className="nav-link" onClick={() => setCartOpen(true)} aria-label="Open shopping cart">
            <ShoppingCart size={16} /> Cart ({cartCount})
          </button>
        </nav>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-content">
          <h1>Discover Amazing Tech Deals!</h1>
          <p className="hero-sub">Premium electronics, unbeatable prices.</p>
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="search"
              className="search-bar"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search products"
            />
            <button className="cta-btn" onClick={scrollToProducts}>Shop Now</button>
          </div>
        </div>
      </section>

      <section className="products" id="products" ref={productsRef}>
        <h2>Featured Products</h2>
        <div className="category-chips">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        {filteredProducts.length === 0 ? (
          <p className="no-results">No products match "{searchTerm}".</p>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} status={statusMap[p.id]} />
            ))}
          </div>
        )}
      </section>

      <aside className={`cart-sidebar ${cartOpen ? 'open' : ''}`} role="dialog" aria-labelledby="cart-title" aria-hidden={!cartOpen}>
        <div className="cart-header">
          <h3 id="cart-title">Your Cart</h3>
          <button className="close-cart" onClick={() => setCartOpen(false)} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        {checkoutState === 'done' ? (
          <div className="checkout-success">
            <Check size={42} />
            <p>Order placed! Thanks for shopping with TechGear Hub.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
              ) : (
                cart.map((item) => <CartItemRow key={item.id} item={item} onUpdateQty={updateQty} />)
              )}
            </div>
            <div className="cart-total">
              <p><strong>Total: {formatINR(cartTotal)}</strong></p>
              <button className="checkout-btn" onClick={checkout} disabled={cart.length === 0}>
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>

      <div className={`overlay ${cartOpen ? 'active' : ''}`} onClick={() => setCartOpen(false)} />

      {toast && <div className="toast" role="status">{toast}</div>}

      <footer>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#privacy">Privacy</a>
          <a href="#" aria-label="Twitter">Twitter</a>
          <a href="#" aria-label="Instagram">Instagram</a>
        </div>
        <p>&copy; 2026 TechGear Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
