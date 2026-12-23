import { useEffect, useMemo, useState } from "react";
import {
  Search, UserRound, Heart, ShoppingBag, Menu, X, ChevronDown,
  ChevronRight, Plus, Minus, Trash2, SlidersHorizontal, ArrowRight,
  Truck, RefreshCw, ShieldCheck, Star
} from "lucide-react";
import {
  BrowserRouter, Routes, Route, Link, useNavigate, useParams, useLocation
} from "react-router-dom";
import "./App.css";
import Admin from "./Admin.jsx";
import { readHomepageCMS, DEFAULT_HOMEPAGE_CMS } from "./HomepageCMS.jsx";

const products = [
  { id: 1, name: "The Everyday Blazer", category: "Women", type: "Clothing", price: 2490, oldPrice: 3290, tag: "BESTSELLER", color: "Sand", sizes: ["XS", "S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", description: "A timeless tailored layer designed to move effortlessly from workdays to weekends." },
  { id: 2, name: "Essential Linen Shirt", category: "Men", type: "Clothing", price: 1490, oldPrice: 1890, tag: "NEW", color: "Ivory", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85", description: "An easy, breathable linen shirt with a relaxed silhouette and refined finish." },
  { id: 3, name: "Modern Everyday Dress", category: "Women", type: "Dresses", price: 1990, oldPrice: 2490, tag: "TRENDING", color: "Black", sizes: ["XS", "S", "M", "L"], image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85", description: "A versatile dress with clean lines and a flattering shape for everyday dressing." },
  { id: 4, name: "Classic Urban Jacket", category: "Men", type: "Outerwear", price: 2890, oldPrice: 3590, tag: "LIMITED", color: "Olive", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85", description: "A modern utility-inspired jacket made for layering through the seasons." },
  { id: 5, name: "Soft Tailored Trousers", category: "Women", type: "Bottoms", price: 1790, oldPrice: 2190, tag: "", color: "Stone", sizes: ["XS", "S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1506629905607-d9a9d4f4b1d5?auto=format&fit=crop&w=900&q=85", description: "Relaxed tailoring and a clean drape make these trousers an everyday essential." },
  { id: 6, name: "Relaxed Cotton Tee", category: "Men", type: "T-shirts", price: 890, oldPrice: 1190, tag: "VALUE PICK", color: "White", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", description: "A soft cotton staple with a relaxed fit that works with everything." },
  { id: 7, name: "Weekend Knit Top", category: "Women", type: "Tops", price: 1290, oldPrice: 1590, tag: "NEW", color: "Cream", sizes: ["XS", "S", "M", "L"], image: "https://images.unsplash.com/photo-1564257577-7a3e3e7f6b6b?auto=format&fit=crop&w=900&q=85", description: "A soft-textured knit that brings a little polish to your everyday wardrobe." },
  { id: 8, name: "Everyday Overshirt", category: "Men", type: "Shirts", price: 2190, oldPrice: 2790, tag: "", color: "Taupe", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", description: "A versatile overshirt with a relaxed shape and thoughtful details." },
  { id: 9, name: "City Edit Co-ord Set", category: "Women", type: "Co-ords", price: 2690, oldPrice: 3290, tag: "JUST IN", color: "Beige", sizes: ["XS", "S", "M", "L"], image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85", description: "A coordinated two-piece look that makes getting dressed feel effortless." },
  { id: 10, name: "Minimal Everyday Polo", category: "Men", type: "T-shirts", price: 1190, oldPrice: 1490, tag: "", color: "Navy", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=900&q=85", description: "A clean, easy polo made for smart-casual everyday wear." },
  { id: 11, name: "Sculpted Midi Skirt", category: "Women", type: "Bottoms", price: 1590, oldPrice: 1990, tag: "POPULAR", color: "Chocolate", sizes: ["XS", "S", "M", "L"], image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85", description: "A flattering midi skirt with a simple silhouette and easy styling potential." },
  { id: 12, name: "Weekend Casual Shirt", category: "Men", type: "Shirts", price: 1690, oldPrice: 2090, tag: "NEW", color: "Blue", sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85", description: "A relaxed shirt that brings comfort and a considered finish together." },
];

const money = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

function Header({ cartCount, wishCount, homepageCms }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const announcement = homepageCms?.published ? homepageCms.announcement : DEFAULT_HOMEPAGE_CMS.announcement;
  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/collections?search=${encodeURIComponent(query)}`);
    setSearchOpen(false); setMobileOpen(false);
  };
  return <>
    {announcement?.enabled && <div className="announcement"><span>{announcement.leftText}</span><b>{announcement.message}</b><span>{announcement.rightText}</span></div>}
    <header className="site-header">
      <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
      <Link to="/" className="brand">AUREL<span>®</span><small>EVERYDAY, ELEVATED.</small></Link>
      <nav className={mobileOpen ? "main-nav open" : "main-nav"}>
        <Link onClick={() => setMobileOpen(false)} to="/">Home</Link>
        <Link onClick={() => setMobileOpen(false)} to="/women">Women <ChevronDown size={13}/></Link>
        <Link onClick={() => setMobileOpen(false)} to="/men">Men <ChevronDown size={13}/></Link>
        <Link onClick={() => setMobileOpen(false)} to="/collections">Collections</Link>
        <Link onClick={() => setMobileOpen(false)} to="/new-arrivals">New Arrivals</Link>
        <Link onClick={() => setMobileOpen(false)} to="/sale" className="sale-link">Sale</Link>
      </nav>
      <div className="header-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search /></button>
        <Link className="icon-btn desktop-action" aria-label="Account" to="/account"><UserRound /></Link>
        <Link className="icon-btn" aria-label="Wishlist" to="/wishlist"><Heart /><i>{wishCount}</i></Link>
        <Link className="icon-btn" aria-label="Shopping bag" to="/cart"><ShoppingBag /><i>{cartCount}</i></Link>
      </div>
      {searchOpen && <form className="search-panel" onSubmit={submitSearch}><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, styles and more..."/><button type="submit">SEARCH</button><button type="button" className="icon-btn" onClick={()=>setSearchOpen(false)}><X size={18}/></button></form>}
    </header>
  </>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div className="footer-brand"><Link to="/" className="brand">AUREL<span>®</span></Link><p>Thoughtful everyday pieces. Made to move with you.</p><div className="socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a></div></div>
      <div><h4>SHOP</h4><Link to="/women">Women</Link><Link to="/men">Men</Link><Link to="/new-arrivals">New Arrivals</Link><Link to="/sale">Sale</Link></div>
      <div><h4>HELP</h4><Link to="/shipping">Shipping & Delivery</Link><Link to="/returns">Returns & Exchanges</Link><Link to="/faqs">FAQs</Link><Link to="/contact">Contact Us</Link></div>
      <div><h4>ABOUT AUREL</h4><Link to="/about">Our Story</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 AUREL. ALL RIGHTS RESERVED.</span><span>MADE FOR EVERYDAY LIVING.</span><span>INDIA · INR ₹</span></div>
  </footer>;
}

function Toast({ message }) { return message ? <div className="toast">{message}</div> : null; }

function ProductCard({ product, wished, onWish, onAdd }) {
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`} className="product-image"><img src={product.image} alt={product.name} loading="lazy"/></Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`wish-button ${wished ? "active" : ""}`} onClick={()=>onWish(product.id)} aria-label="Add to wishlist"><Heart size={18} fill={wished ? "currentColor" : "none"}/></button>
      <button className="quick-add" disabled={Number(product.stock)===0} onClick={()=>onAdd(product)}>{Number(product.stock)===0?"OUT OF STOCK":"QUICK ADD"} <Plus size={15}/></button>
    </div>
    <div className="product-info"><div><Link to={`/products/${product.id}`} className="product-name">{product.name}</Link><span className="product-color">{product.color}</span></div><div className="product-prices"><b>{money(product.price)}</b>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div></div>
    <div className="product-sizes">{product.sizes.map(s=><span key={s}>{s}</span>)}</div>
  </article>;
}

function SectionHeading({ eyebrow, title, link, to="/collections" }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><Link to={to} className="text-link">{link || "VIEW ALL"} <ArrowRight size={16}/></Link></div>;
}

function Home({ products, wishlist, toggleWish, quickAdd, homepageCms }) {
  const cms = homepageCms?.published ? homepageCms : DEFAULT_HOMEPAGE_CMS;

  const sectionContent = {
    categories: (
      <section className="category-section page-width">
        <SectionHeading eyebrow="FIND YOUR FIT" title="Shop by category" link="EXPLORE ALL" to="/collections" />
        <div className="category-grid">
          <Link to="/women" className="category-tile"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85" alt="Women's collection"/><span>01 / THE WOMEN'S EDIT</span><h3>For her</h3><b>SHOP WOMEN <ArrowRight/></b></Link>
          <Link to="/men" className="category-tile"><img src="https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1000&q=85" alt="Men's collection"/><span>02 / THE MEN'S EDIT</span><h3>For him</h3><b>SHOP MEN <ArrowRight/></b></Link>
          <Link to="/new-arrivals" className="category-tile"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85" alt="New arrivals"/><span>03 / JUST LANDED</span><h3>Fresh finds</h3><b>NEW ARRIVALS <ArrowRight/></b></Link>
        </div>
      </section>
    ),
    newArrivals: (
      <section className="product-section page-width">
        <SectionHeading eyebrow="THE LATEST & THE LOVELY" title="New arrivals" link="SHOP NEW IN" to="/new-arrivals" />
        <div className="product-grid">{products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} wished={wishlist.includes(p.id)} onWish={toggleWish} onAdd={quickAdd} />)}</div>
      </section>
    ),
    promo: cms.promo?.enabled !== false ? (
      <section className="promo-banner">
        <img src={cms.promo.image} alt="AUREL style edit" />
        <div className="promo-copy"><span>{cms.promo.eyebrow}</span><h2>{cms.promo.title}<br/><em>{cms.promo.titleEmphasis}</em></h2><p>{cms.promo.subtitle}</p><Link to={cms.promo.buttonLink || "/collections"} className="btn btn-dark">{cms.promo.buttonText} <ArrowRight size={16}/></Link></div>
      </section>
    ) : null,
    bestsellers: (
      <section className="product-section page-width">
        <SectionHeading eyebrow="YOUR NEW GO-TO'S" title="The AUREL bestsellers" link="SHOP BESTSELLERS" to="/collections" />
        <div className="product-grid">{products.slice(4, 8).map(p => <ProductCard key={p.id} product={p} wished={wishlist.includes(p.id)} onWish={toggleWish} onAdd={quickAdd} />)}</div>
      </section>
    ),
    sale: (
      <section className="sale-band"><div><span>THE AUREL SALE</span><h2>A little more style.<br/>A little less spend.</h2><p>Discover selected pieces at special prices.</p></div><Link to="/sale" className="btn btn-light">SHOP THE SALE <ArrowRight size={16}/></Link></section>
    ),
    newsletter: (
      <section className="newsletter page-width"><div><span className="eyebrow">THE AUREL LETTER</span><h2>Good things, straight to your inbox.</h2><p>Be the first to know about new drops, exclusive offers and more.</p></div><Newsletter/></section>
    ),
  };

  return <main>
    {cms.hero?.enabled !== false && <section className="hero">
      <img src={cms.hero.image || DEFAULT_HOMEPAGE_CMS.hero.image} alt="AUREL latest fashion collection" />
      <div className="hero-shade"></div>
      <div className="hero-copy"><span>{cms.hero.eyebrow}</span><h1>{cms.hero.title}<br/><em>{cms.hero.titleEmphasis}</em></h1><p>{cms.hero.subtitle}</p>
        <div className="hero-buttons"><Link to={cms.hero.primaryLink || "/women"} className="btn btn-light">{cms.hero.primaryText} <ArrowRight size={16}/></Link><Link to={cms.hero.secondaryLink || "/men"} className="btn btn-outline-light">{cms.hero.secondaryText}</Link></div>
      </div>
      <div className="hero-counter">01 <span>/</span> 03</div>
    </section>}
    <div className="benefit-strip"><span><Truck/> FREE SHIPPING ABOVE ₹1,999</span><span><RefreshCw/> EASY 7-DAY RETURNS</span><span><ShieldCheck/> SECURE CHECKOUT</span><span><Star/> MADE FOR EVERYDAY</span></div>
    {(Array.isArray(cms.sections) ? cms.sections : DEFAULT_HOMEPAGE_CMS.sections).filter(section => section.enabled).map(section => <div key={section.id}>{sectionContent[section.id] || null}</div>)}
  </main>;
}

function Newsletter() {
  const [email,setEmail]=useState(""); const [done,setDone]=useState(false);
  return done ? <p className="success-message">Thank you! You're on the list.</p> : <form className="newsletter-form" onSubmit={e=>{e.preventDefault();if(email.includes("@"))setDone(true);}}><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email address"/><button type="submit">SUBSCRIBE <ArrowRight size={16}/></button></form>;
}

function ListingPage({ products, wishlist, toggleWish, quickAdd }) {
  const location=useLocation(); const params=new URLSearchParams(location.search);
  const path=location.pathname; const initialSearch=params.get("search")||"";
  const [search,setSearch]=useState(initialSearch); const [sort,setSort]=useState("featured"); const [category,setCategory]=useState("All"); const [showFilters,setShowFilters]=useState(false);
  const title=path==="/women"?"Women's collection":path==="/men"?"Men's collection":path==="/new-arrivals"?"New arrivals":path==="/sale"?"The AUREL sale":"Shop all";
  const filtered=useMemo(()=>{let list=products.filter(p=>(path==="/women"?p.category==="Women":path==="/men"?p.category==="Men":path==="/sale"?p.oldPrice>p.price:true));if(category!=="All")list=list.filter(p=>p.type===category);if(search)list=list.filter(p=>(p.name+" "+p.category+" "+p.type).toLowerCase().includes(search.toLowerCase()));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));return list;},[products,path,category,search,sort]);
  const types=["All",...new Set(products.filter(p=>path==="/women"?p.category==="Women":path==="/men"?p.category==="Men":true).map(p=>p.type))];
  return <main className="listing-page page-width"><div className="breadcrumbs"><Link to="/">HOME</Link><ChevronRight size={13}/><span>{title.toUpperCase()}</span></div><div className="listing-intro"><span className="eyebrow">THE AUREL COLLECTION</span><h1>{title}</h1><p>Find the pieces that make every day feel a little more considered.</p></div>
    <div className="listing-toolbar"><span>{filtered.length} PRODUCTS</span><div className="toolbar-actions"><button className="filter-toggle" onClick={()=>setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> FILTER</button><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name: A to Z</option></select></div></div>
    {showFilters&&<div className="filter-panel"><label>SEARCH<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search this collection"/></label><div><span>SHOP BY TYPE</span><div className="filter-chips">{types.map(t=><button className={category===t?"selected":""} key={t} onClick={()=>setCategory(t)}>{t}</button>)}</div></div></div>}
    {filtered.length ? <div className="product-grid listing-grid">{filtered.map(p=><ProductCard key={p.id} product={p} wished={wishlist.includes(p.id)} onWish={toggleWish} onAdd={quickAdd}/>)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try changing your search or filters.</p><button className="btn btn-dark" onClick={()=>{setSearch("");setCategory("All");}}>CLEAR FILTERS</button></div>}
  </main>;
}

function ProductDetails({ products, wishlist,toggleWish,addToCart }) {
  const {id}=useParams(); const product=products.find(p=>p.id===Number(id)); const [size,setSize]=useState(""); const [qty,setQty]=useState(1); const [tab,setTab]=useState("description");
  if(!product)return <div className="empty-state"><h2>Product not found</h2><Link to="/collections">Continue shopping</Link></div>;
  return <main className="detail-page page-width"><div className="breadcrumbs"><Link to="/">HOME</Link><ChevronRight size={13}/><Link to="/collections">COLLECTIONS</Link><ChevronRight size={13}/><span>{product.name.toUpperCase()}</span></div><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-info"><span className="eyebrow">{product.category.toUpperCase()} / {product.type.toUpperCase()}</span><h1>{product.name}</h1><div className="detail-price"><b>{money(product.price)}</b>{product.oldPrice&&<del>{money(product.oldPrice)}</del>}<span>Inclusive of all taxes</span></div><p className="detail-description">{product.description}</p><div className="detail-color"><b>COLOUR</b><span>{product.color}</span></div><div className="size-heading"><b>SELECT SIZE</b><button onClick={()=>setTab("size")}>SIZE GUIDE</button></div><div className="size-options">{(product.sizes||["S","M","L","XL"]).map(s=><button key={s} className={size===s?"selected":""} onClick={()=>setSize(s)}>{s}</button>)}</div><div className="qty-row"><b>QUANTITY</b><div><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={14}/></button><span>{qty}</span><button onClick={()=>setQty(Math.min(10,qty+1))}><Plus size={14}/></button></div></div><div className="detail-actions"><button className="btn btn-dark" onClick={()=>{if(!size){alert("Please select a size first.");return;}addToCart(product,size,qty);}}>ADD TO BAG <ShoppingBag size={17}/></button><button className={`detail-wish ${wishlist.includes(product.id)?"active":""}`} onClick={()=>toggleWish(product.id)}><Heart fill={wishlist.includes(product.id)?"currentColor":"none"}/></button></div><div className="delivery-note"><Truck/><div><b>Delivery & returns</b><span>Free shipping above ₹1,999. Easy 7-day returns on eligible items.</span></div></div><div className="detail-tabs"><button className={tab==="description"?"active":""} onClick={()=>setTab("description")}>DESCRIPTION</button><button className={tab==="size"?"active":""} onClick={()=>setTab("size")}>SIZE GUIDE</button><button className={tab==="care"?"active":""} onClick={()=>setTab("care")}>CARE</button></div><p className="tab-content">{tab==="description"?product.description:tab==="size"?"Please refer to the size selection above. If you are between sizes, we recommend choosing the larger size.":"Follow the care label on the garment. Wash with similar colours and avoid harsh detergents."}</p></div></div></main>;
}

function CartPage({ cart,setCart }) {
  const navigate=useNavigate(); const update=(key,delta)=>setCart(c=>c.map(x=>x.key===key?{...x,qty:Math.max(1,x.qty+delta)}:x)); const remove=key=>setCart(c=>c.filter(x=>x.key!==key));
  const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0); const shipping=subtotal>=1999||subtotal===0?0:99;
  return <main className="page-width cart-page"><div className="listing-intro"><span className="eyebrow">YOUR AUREL BAG</span><h1>Shopping bag</h1><p>{cart.length} {cart.length===1?"item":"items"} in your bag</p></div>{!cart.length?<div className="empty-state"><ShoppingBag size={38}/><h2>Your bag is waiting</h2><p>Looks like you haven't added anything yet.</p><Link to="/collections" className="btn btn-dark">START SHOPPING <ArrowRight size={16}/></Link></div>:<div className="cart-layout"><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.key}><Link to={`/products/${item.id}`}><img src={item.image} alt={item.name}/></Link><div className="cart-item-info"><Link to={`/products/${item.id}`}><b>{item.name}</b></Link><span>Colour: {item.color} · Size: {item.size}</span><b>{money(item.price)}</b><div className="cart-qty"><button onClick={()=>update(item.key,-1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>update(item.key,1)}><Plus size={13}/></button><button className="remove-item" onClick={()=>remove(item.key)}><Trash2 size={15}/> REMOVE</button></div></div></div>)}</div><aside className="order-summary"><h3>ORDER SUMMARY</h3><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Shipping</span><b>{shipping===0?"FREE":money(shipping)}</b></div><div className="summary-total"><span>Total</span><b>{money(subtotal+shipping)}</b></div>{subtotal>0&&subtotal<1999&&<p className="shipping-hint">You're {money(1999-subtotal)} away from free shipping.</p>}<Link className="btn btn-dark checkout-btn" to="/checkout">PROCEED TO CHECKOUT <ArrowRight size={16}/></Link><p className="secure-note"><ShieldCheck size={15}/> Secure checkout</p></aside></div>}</main>;
}

function WishlistPage({ products, wishlist,toggleWish,quickAdd }) {
  const saved=products.filter(p=>wishlist.includes(p.id));
  return <main className="page-width listing-page"><div className="listing-intro"><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist</h1><p>Your favourite pieces, all in one place.</p></div>{saved.length?<div className="product-grid">{saved.map(p=><ProductCard key={p.id} product={p} wished onWish={toggleWish} onAdd={quickAdd}/>)}</div>:<div className="empty-state"><Heart size={38}/><h2>Your wishlist is empty</h2><p>Save the pieces you love and find them here.</p><Link className="btn btn-dark" to="/collections">EXPLORE COLLECTIONS</Link></div>}</main>;
}

function AccountPage() {
  const [mode,setMode]=useState("login");
  return <main className="account-page"><div className="account-card"><span className="eyebrow">WELCOME TO AUREL</span><h1>{mode==="login"?"Sign in":"Create an account"}</h1><p>Access your orders, saved pieces and more.</p><form onSubmit={e=>e.preventDefault()}>{mode==="register"&&<label>FULL NAME<input required placeholder="Your name"/></label>}<label>EMAIL ADDRESS<input required type="email" placeholder="you@example.com"/></label><label>PASSWORD<input required type="password" minLength="6" placeholder="Enter your password"/></label><button className="btn btn-dark" type="button" disabled>{mode==="login"?"SIGN IN":"CREATE ACCOUNT"} <ArrowRight size={16}/></button></form><p className="auth-backend-note">Account sign-in and registration will be activated when the Spring Boot backend is connected. Your details are not submitted or stored yet.</p><p className="switch-auth">{mode==="login"?"New to AUREL?":"Already have an account?"} <button onClick={()=>setMode(mode==="login"?"register":"login")}>{mode==="login"?"Create an account":"Sign in"}</button></p><Link className="account-orders-link" to="/account/orders">View order history</Link></div></main>;
}

function CheckoutPage({ cart, onPlaceOrder }) {
  const navigate=useNavigate();
  const subtotal=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  const shipping=subtotal>=1999||subtotal===0?0:99;
  const [form,setForm]=useState({name:"",email:"",phone:"",address:"",city:"",state:"Tamil Nadu",pincode:"",payment:"Cash on Delivery"});
  const [errors,setErrors]=useState("");
  const update=(key,value)=>setForm(old=>({...old,[key]:value}));
  function submit(e){e.preventDefault();if(!cart.length){navigate("/collections");return;}if(form.phone.length<10||form.pincode.length<6){setErrors("Enter a valid 10-digit phone number and 6-digit PIN code.");return;}const order=onPlaceOrder(form,{subtotal,shipping,total:subtotal+shipping});navigate(`/order-success/${order.id}`);}
  if(!cart.length)return <main className="page-width empty-state"><h2>Your bag is empty</h2><Link to="/collections" className="btn btn-dark">CONTINUE SHOPPING</Link></main>;
  return <main className="page-width checkout-page"><div className="listing-intro"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1><p>Complete your delivery details to place a demo order.</p></div><form className="checkout-layout" onSubmit={submit}><section className="checkout-form"><div className="checkout-section"><h2>Contact information</h2><div className="checkout-fields"><label>FULL NAME<input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Your full name"/></label><label>EMAIL ADDRESS<input required type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label><label>PHONE NUMBER<input required inputMode="numeric" maxLength="10" value={form.phone} onChange={e=>update("phone",e.target.value.replace(/\D/g,""))} placeholder="10-digit mobile number"/></label></div></div><div className="checkout-section"><h2>Delivery address</h2><div className="checkout-fields"><label className="field-wide">ADDRESS<input required value={form.address} onChange={e=>update("address",e.target.value)} placeholder="House no., street, area"/></label><label>CITY<input required value={form.city} onChange={e=>update("city",e.target.value)} placeholder="City"/></label><label>STATE<input required value={form.state} onChange={e=>update("state",e.target.value)}/></label><label>PIN CODE<input required inputMode="numeric" maxLength="6" value={form.pincode} onChange={e=>update("pincode",e.target.value.replace(/\D/g,""))} placeholder="6-digit PIN code"/></label></div></div><div className="checkout-section"><h2>Payment method</h2><label className="payment-choice"><input type="radio" checked={form.payment==="Cash on Delivery"} onChange={()=>update("payment","Cash on Delivery")}/> Cash on Delivery <span>Available in this frontend demo</span></label><label className="payment-choice disabled-choice"><input type="radio" checked={form.payment==="Online Payment"} onChange={()=>update("payment","Online Payment")}/> Online payment <span>Will be enabled with payment gateway integration</span></label></div>{errors&&<p className="checkout-error">{errors}</p>}<p className="checkout-demo-note">Demo checkout only: this creates a local sample order. No payment is collected and no delivery request is sent.</p><button className="btn btn-dark checkout-submit">PLACE DEMO ORDER <ArrowRight size={16}/></button></section><aside className="order-summary"><h3>YOUR ORDER</h3>{cart.map(item=><div className="checkout-summary-item" key={item.key}><img src={item.image} alt=""/><div><b>{item.name}</b><span>Size {item.size} · Qty {item.qty}</span></div><strong>{money(item.price*item.qty)}</strong></div>)}<div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Shipping</span><b>{shipping?money(shipping):"FREE"}</b></div><div className="summary-total"><span>Total</span><b>{money(subtotal+shipping)}</b></div></aside></form></main>;
}

function OrderSuccessPage(){const {id}=useParams();const order=readLocal("aurel_demo_orders_v1",[]).find(item=>String(item.id)===String(id));return <main className="page-width order-success"><div className="success-mark">✓</div><span className="eyebrow">ORDER PLACED</span><h1>Thank you for choosing AUREL.</h1><p>Your demo order has been saved in this browser.</p>{order&&<div className="success-order-card"><span>ORDER REFERENCE</span><b>{order.id}</b><span>ORDER TOTAL</span><b>{money(order.total)}</b><span>PAYMENT</span><b>{order.payment}</b></div>}<div className="success-actions"><Link className="btn btn-dark" to="/account/orders">VIEW ORDER HISTORY</Link><Link className="btn btn-outline-dark" to="/collections">CONTINUE SHOPPING</Link></div></main>;}

function OrderHistoryPage(){const orders=readLocal("aurel_demo_orders_v1",[]);return <main className="page-width order-history"><div className="listing-intro"><span className="eyebrow">YOUR AUREL ACCOUNT</span><h1>Order history</h1><p>Orders placed in this browser demo.</p></div>{orders.length?<div className="history-list">{orders.map(order=><article className="history-card" key={order.id}><div><span>ORDER #{order.id}</span><b>{new Date(order.createdAt).toLocaleDateString("en-IN")}</b></div><div><span>ITEMS</span><b>{order.items.reduce((n,item)=>n+item.qty,0)}</b></div><div><span>TOTAL</span><b>{money(order.total)}</b></div><div><span>STATUS</span><b className="demo-order-status">Demo order</b></div></article>)}</div>:<div className="empty-state"><ShoppingBag size={34}/><h2>No orders yet</h2><p>Your placed demo orders will appear here.</p><Link to="/collections" className="btn btn-dark">START SHOPPING</Link></div>}</main>;
}

const readLocal=(key,fallback)=>{try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback;}catch{return fallback;}};

function InfoPage({ title }) { return <main className="page-width info-page"><span className="eyebrow">AUREL CUSTOMER CARE</span><h1>{title}</h1><p>We're here to make your AUREL experience simple and enjoyable. More information will be available here soon.</p><Link to="/collections" className="btn btn-dark">CONTINUE SHOPPING</Link></main>; }

function StoreApp() {
  const [homepageCms, setHomepageCms] = useState(() => readHomepageCMS());
  const [cart,setCart]=useState(()=>readLocal("aurel_cart_v1",[]));
  const [wishlist,setWishlist]=useState(()=>readLocal("aurel_wishlist_v1",[]));
  const [productsState,setProductsState]=useState(()=>{
    const admin=readLocal("aurel_admin_products_v1",null);
    return admin?admin.filter(p=>p.status!=="Draft").map(p=>({...p,color:p.color||"As shown",sizes:p.sizes||["S","M","L","XL"],description:p.description||"A considered AUREL wardrobe essential."})):products;
  });
  const [toast,setToast]=useState("");
  useEffect(() => {
    const syncHomepage = () => setHomepageCms(readHomepageCMS());
    window.addEventListener("aurel-homepage-updated", syncHomepage);
    window.addEventListener("storage", syncHomepage);
    window.addEventListener("focus", syncHomepage);
    return () => {
      window.removeEventListener("aurel-homepage-updated", syncHomepage);
      window.removeEventListener("storage", syncHomepage);
      window.removeEventListener("focus", syncHomepage);
    };
  }, []);
  useEffect(()=>{localStorage.setItem("aurel_cart_v1",JSON.stringify(cart));},[cart]);
  useEffect(()=>{localStorage.setItem("aurel_wishlist_v1",JSON.stringify(wishlist));},[wishlist]);
  useEffect(()=>{const sync=()=>{const admin=readLocal("aurel_admin_products_v1",null);if(admin)setProductsState(admin.filter(p=>p.status!=="Draft").map(p=>({...p,color:p.color||"As shown",sizes:p.sizes||["S","M","L","XL"],description:p.description||"A considered AUREL wardrobe essential."})));};window.addEventListener("aurel-products-updated",sync);window.addEventListener("storage",sync);return()=>{window.removeEventListener("aurel-products-updated",sync);window.removeEventListener("storage",sync);};},[]);
  const notify=(msg)=>{setToast(msg);window.clearTimeout(window.__aurelToast);window.__aurelToast=window.setTimeout(()=>setToast(""),2200);};
  const toggleWish=(id)=>{setWishlist(w=>{const exists=w.includes(id);notify(exists?"Removed from wishlist":"Added to wishlist");return exists?w.filter(x=>x!==id):[...w,id];});};
  const addToCart=(product,size="M",qty=1)=>{if(Number(product.stock)===0){notify("This item is currently out of stock");return;}setCart(c=>{const key=`${product.id}-${size}`;const found=c.find(x=>x.key===key);return found?c.map(x=>x.key===key?{...x,qty:Math.min(10,x.qty+qty)}:x):[...c,{...product,key,size,qty}];});notify("Added to your bag");};
  const quickAdd=(product)=>addToCart(product,product.sizes?.[0]||"M",1);
  const placeOrder=(customer,totals)=>{const orders=readLocal("aurel_demo_orders_v1",[]);const order={id:`AU${Date.now().toString().slice(-8)}`,createdAt:new Date().toISOString(),customer,payment:customer.payment,items:cart.map(({id,name,price,image,size,qty})=>({id,name,price,image,size,qty})),...totals};localStorage.setItem("aurel_demo_orders_v1",JSON.stringify([order,...orders]));setCart([]);return order;};
  const cartCount=cart.reduce((s,x)=>s+x.qty,0);
  return <BrowserRouter><Header cartCount={cartCount} wishCount={wishlist.length} homepageCms={homepageCms}/><Routes>
    <Route path="/" element={<Home products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} homepageCms={homepageCms}/>}/>
    <Route path="/women" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/men" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/collections" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/new-arrivals" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/sale" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/products/:id" element={<ProductDetails products={productsState} wishlist={wishlist} toggleWish={toggleWish} addToCart={addToCart}/>}/>
    <Route path="/cart" element={<CartPage cart={cart} setCart={setCart}/>}/>
    <Route path="/checkout" element={<CheckoutPage cart={cart} onPlaceOrder={placeOrder}/>}/>
    <Route path="/order-success/:id" element={<OrderSuccessPage/>}/>
    <Route path="/wishlist" element={<WishlistPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd}/>}/>
    <Route path="/account" element={<AccountPage/>}/>
    <Route path="/account/orders" element={<OrderHistoryPage/>}/>
    <Route path="/admin/*" element={<Admin/>}/>
    {["shipping","returns","faqs","contact","about","privacy","terms"].map(x=><Route key={x} path={`/${x}`} element={<InfoPage title={x.replace(/^./,c=>c.toUpperCase()).replace("faqs","FAQs")}/>}/>)}
    <Route path="*" element={<InfoPage title="Page not found"/>}/>
  </Routes><Footer/><Toast message={toast}/></BrowserRouter>;
}

export default StoreApp;
