import api from "./services/api";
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
import { readWebsitePages, WEBSITE_PAGES_EVENT } from "./WebsitePages.jsx";
import { readNavigationFooter, NAV_FOOTER_EVENT } from "./NavigationFooter.jsx";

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
  const [navigation, setNavigation] = useState(readNavigationFooter);

  useEffect(() => {
    const sync = () => setNavigation(readNavigationFooter());
    window.addEventListener(NAV_FOOTER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(NAV_FOOTER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const navigate = useNavigate();
  const activeCms = homepageCms?.published ? homepageCms : DEFAULT_HOMEPAGE_CMS;
  const announcement = activeCms.announcement;
  const appearance = activeCms.appearance || DEFAULT_HOMEPAGE_CMS.appearance;

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/collections?search=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return <>
    {announcement?.enabled && (
      <div className="announcement" style={{
        backgroundColor: appearance.announcementBackground || "#24231f",
        color: appearance.announcementText || "#ffffff"
      }}>
        <span>{announcement.leftText}</span>
        <b style={{ color: appearance.announcementAccent || "#e6d6c5" }}>
          {announcement.message}
        </b>
        <span>{announcement.rightText}</span>
      </div>
    )}

    <header className="site-header">
      <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X /> : <Menu />}
      </button>

      <Link to="/" className="brand">
        Varahaa Boutique & Fancy<span>®</span><small>EVERYDAY, ELEVATED.</small>
      </Link>

      <nav className={mobileOpen ? "main-nav open" : "main-nav"}>
        {navigation.header.filter((item) => item.enabled !== false).map((item) => (
          <Link
            key={item.id}
            onClick={() => setMobileOpen(false)}
            to={item.path || "/"}
            className={item.id === "sale" ? "sale-link" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}>
          <Search />
        </button>
        <Link className="icon-btn desktop-action" aria-label="Account" to="/account">
          <UserRound />
        </Link>
        <Link className="icon-btn" aria-label="Wishlist" to="/wishlist">
          <Heart /><i>{wishCount}</i>
        </Link>
        <Link className="icon-btn" aria-label="Shopping bag" to="/cart">
          <ShoppingBag /><i>{cartCount}</i>
        </Link>
      </div>

      {searchOpen && (
        <form className="search-panel" onSubmit={submitSearch}>
          <Search size={18} />
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, styles and more..." />
          <button type="submit">SEARCH</button>
          <button type="button" className="icon-btn" onClick={() => setSearchOpen(false)}>
            <X size={18} />
          </button>
        </form>
      )}
    </header>
  </>;
}

function Footer() {
  const [navigation, setNavigation] = useState(readNavigationFooter);

  useEffect(() => {
    const sync = () => setNavigation(readNavigationFooter());
    window.addEventListener(NAV_FOOTER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(NAV_FOOTER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const footerLink = (item) => item.path?.startsWith("http")
    ? <a key={item.id} href={item.path} target="_blank" rel="noreferrer">{item.label}</a>
    : <Link key={item.id} to={item.path || "/"}>{item.label}</Link>;

  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand">
        <Link to="/" className="brand">Varahaa Boutique & Fancy<span>®</span></Link>
        <p>{navigation.brandDescription}</p>
        <div className="socials">
          {navigation.instagram && <a href={navigation.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>}
          {navigation.facebook && <a href={navigation.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>}
        </div>
      </div>

      {navigation.footer.map((group) => (
        <div key={group.id}>
          <h4>{group.title}</h4>
          {group.links.map(footerLink)}
        </div>
      ))}
    </div>

    <div className="footer-bottom">
      <span>{navigation.copyright}</span>
      <span>{navigation.bottomText}</span>
      <span>{navigation.regionText}</span>
    </div>
  </footer>;
}

function Toast({ message }) {
  return message ? <div className="toast">{message}</div> : null;
}

function ProductCard({ product, wished, onWish, onAdd }) {
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button
        className={`wish-button ${wished ? "active" : ""}`}
        onClick={() => onWish(product.id)}
        aria-label="Add to wishlist"
      >
        <Heart size={18} fill={wished ? "currentColor" : "none"} />
      </button>
      <button className="quick-add" disabled={Number(product.stock) === 0} onClick={() => onAdd(product)}>
        {Number(product.stock) === 0 ? "OUT OF STOCK" : "QUICK ADD"} <Plus size={15} />
      </button>
    </div>

    <div className="product-info">
      <div>
        <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
        <span className="product-color">{product.color}</span>
      </div>
      <div className="product-prices">
        <b>{money(product.price)}</b>
        {product.oldPrice && <del>{money(product.oldPrice)}</del>}
      </div>
    </div>

    <div className="product-sizes">
      {(product.sizes || []).map(s => <span key={s}>{s}</span>)}
    </div>
  </article>;
}

function SectionHeading({ eyebrow, title, link, to = "/collections" }) {
  return <div className="section-heading">
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
    <Link to={to} className="text-link">
      {link || "VIEW ALL"} <ArrowRight size={16} />
    </Link>
  </div>;
}



function Home({ products, wishlist, toggleWish, quickAdd, homepageCms }) {
  const cms = homepageCms?.published ? homepageCms : DEFAULT_HOMEPAGE_CMS;

  const categorySettings = cms.categories || {};
  const arrivalSettings = cms.newArrivals || {};

  const categoryHeightStyle = {
    "--category-desktop-height": `${categorySettings.desktopHeight ?? 420}px`,
    "--category-tablet-height": `${categorySettings.tabletHeight ?? 360}px`,
    "--category-mobile-height": `${categorySettings.mobileHeight ?? 320}px`,
    "--category-desktop-columns": categorySettings.desktopColumns ?? 4,
    "--category-tablet-columns": categorySettings.tabletColumns ?? 3,
    "--category-mobile-columns": categorySettings.mobileColumns ?? 2,
    "--category-image-height": `${categorySettings.imageHeight ?? 260}px`,
    "--category-heading-size": `${categorySettings.headingSize ?? 32}px`,
  };

  const arrivalHeightStyle = {
    "--arrivals-desktop-height": `${arrivalSettings.desktopHeight ?? 600}px`,
    "--arrivals-tablet-height": `${arrivalSettings.tabletHeight ?? 540}px`,
    "--arrivals-mobile-height": `${arrivalSettings.mobileHeight ?? 520}px`,
    "--arrivals-desktop-columns": arrivalSettings.desktopColumns ?? 4,
    "--arrivals-tablet-columns": arrivalSettings.tabletColumns ?? 3,
    "--arrivals-mobile-columns": arrivalSettings.mobileColumns ?? 2,
    "--arrivals-image-height": `${arrivalSettings.imageHeight ?? 320}px`,
    "--arrivals-heading-size": `${arrivalSettings.headingSize ?? 32}px`,
  };

  const heroHeightStyle = {
    "--hero-desktop-height": `${cms.hero?.desktopHeight ?? 420}px`,
    "--hero-tablet-height": `${cms.hero?.tabletHeight ?? 340}px`,
    "--hero-mobile-height": `${cms.hero?.mobileHeight ?? 260}px`,
  };

  const promoHeightStyle = {
    "--promo-desktop-height": `${cms.promo?.desktopHeight ?? 440}px`,
    "--promo-tablet-height": `${cms.promo?.tabletHeight ?? 380}px`,
    "--promo-mobile-height": `${cms.promo?.mobileHeight ?? 390}px`,
  };

  const saleHeightStyle = {
    "--sale-desktop-height": `${cms.sale?.desktopHeight ?? 230}px`,
    "--sale-tablet-height": `${cms.sale?.tabletHeight ?? 220}px`,
    "--sale-mobile-height": `${cms.sale?.mobileHeight ?? 280}px`,
  };

  const sectionContent = {
    categories: (
      <section
        className="category-section page-width"
        style={categoryHeightStyle}
      >
        <SectionHeading
          eyebrow="FIND YOUR FIT"
          title="Shop by category"
          link="EXPLORE ALL"
          to="/collections"
        />

        <div className="category-grid">
          <Link to="/women" className="category-tile">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
              alt="Women's collection"
            />
            <span>01 / THE WOMEN'S EDIT</span>
            <h3>For her</h3>
            <b>SHOP WOMEN <ArrowRight /></b>
          </Link>

          <Link to="/men" className="category-tile">
            <img
              src="https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1000&q=85"
              alt="Men's collection"
            />
            <span>02 / THE MEN'S EDIT</span>
            <h3>For him</h3>
            <b>SHOP MEN <ArrowRight /></b>
          </Link>

          <Link to="/new-arrivals" className="category-tile">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85"
              alt="New arrivals"
            />
            <span>03 / JUST LANDED</span>
            <h3>Fresh finds</h3>
            <b>NEW ARRIVALS <ArrowRight /></b>
          </Link>
        </div>
      </section>
    ),

    newArrivals: (
      <section
        className="product-section page-width new-arrivals-section"
        style={arrivalHeightStyle}
      >
        <SectionHeading
          eyebrow="THE LATEST & THE LOVELY"
          title="New arrivals"
          link="SHOP NEW IN"
          to="/new-arrivals"
        />

        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              wished={wishlist.includes(p.id)}
              onWish={toggleWish}
              onAdd={quickAdd}
            />
          ))}
        </div>
      </section>
    ),

    promo: cms.promo?.enabled !== false ? (
      <section
        className="promo-banner"
        style={{
          ...promoHeightStyle,
          backgroundColor: cms.appearance?.promoBackground || "#c5beb2",
        }}
      >
        <img src={cms.promo.image} alt="Varahaa Boutique & Fancy style edit" />
        <div
          className="promo-shade"
          style={{
            backgroundColor: cms.appearance?.promoOverlayColor || "#f6f3ec",
            opacity: (cms.appearance?.promoOverlayOpacity ?? 82) / 100,
          }}
        />
        <div className="promo-copy">
          <span style={{ color: cms.appearance?.promoEyebrowColor || "#24231f" }}>
            {cms.promo.eyebrow}
          </span>
          <h2 style={{ color: cms.appearance?.promoHeadingColor || "#24231f" }}>
            {cms.promo.title}<br />
            <em>{cms.promo.titleEmphasis}</em>
          </h2>
          <p style={{ color: cms.appearance?.promoSubtitleColor || "#57534c" }}>
            {cms.promo.subtitle}
          </p>
          <Link
            to={cms.promo.buttonLink || "/collections"}
            className="btn btn-dark"
            style={{
              backgroundColor: cms.appearance?.promoButtonBackground || "#24231f",
              color: cms.appearance?.promoButtonText || "#ffffff",
              borderColor: cms.appearance?.promoButtonBorder || "#24231f",
            }}
          >
            {cms.promo.buttonText} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    ) : null,

    bestsellers: (
      <section className="product-section page-width">
        <SectionHeading
          eyebrow="YOUR NEW GO-TO'S"
          title="The Varahaa Boutique & Fancy bestsellers"
          link="SHOP BESTSELLERS"
          to="/collections"
        />
        <div className="product-grid">
          {products.slice(4, 8).map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              wished={wishlist.includes(p.id)}
              onWish={toggleWish}
              onAdd={quickAdd}
            />
          ))}
        </div>
      </section>
    ),

    sale: (
      <section className="sale-band" style={saleHeightStyle}>
        <div>
          <span>THE Varahaa Boutique & Fancy SALE</span>
          <h2>A little more style.<br />A little less spend.</h2>
          <p>Discover selected pieces at special prices.</p>
        </div>
        <Link to="/sale" className="btn btn-light">
          SHOP THE SALE <ArrowRight size={16} />
        </Link>
      </section>
    ),

    newsletter: (
      <section className="newsletter page-width">
        <div>
          <span className="eyebrow">THE Varahaa Boutique & Fancy LETTER</span>
          <h2>Good things, straight to your inbox.</h2>
          <p>Be the first to know about new drops, exclusive offers and more.</p>
        </div>
        <Newsletter />
      </section>
    ),
  };

  return (
    <main>
      {cms.hero?.enabled !== false && (
        <section
          className="hero"
          style={{
            ...heroHeightStyle,
            backgroundColor: cms.appearance?.heroBackgroundColor || "#c8c2b7",
          }}
        >
          <img
            src={cms.hero.image || DEFAULT_HOMEPAGE_CMS.hero.image}
            alt="Varahaa Boutique & Fancy latest fashion collection"
          />
          <div
            className="hero-shade"
            style={{
              backgroundColor: cms.appearance?.heroOverlayColor || "#12110f",
              opacity: (cms.appearance?.heroOverlayOpacity ?? 52) / 100,
            }}
          />
          <div className="hero-copy" style={{ textAlign: cms.typography?.alignment || "left" }}>
            <span style={{ color: cms.appearance?.heroEyebrowColor || "#ffffff" }}>
              {cms.hero.eyebrow}
            </span>
            <h1
              style={{
                fontFamily: cms.typography?.headingFont || "Playfair Display",
                fontSize: `clamp(32px, ${((cms.typography?.headingSize || 64) / 1440) * 100}vw, ${cms.typography?.headingSize || 64}px)`,
                fontWeight: cms.typography?.headingWeight || 500,
                color: cms.typography?.headingColor || "#ffffff",
                letterSpacing: `${cms.typography?.letterSpacing || 0}px`,
              }}
            >
              {cms.hero.title}<br />
              <em>{cms.hero.titleEmphasis}</em>
            </h1>
            <p
              style={{
                fontFamily: cms.typography?.subtitleFont || "DM Sans",
                fontSize: `${cms.typography?.subtitleSize || 15}px`,
                color: cms.typography?.subtitleColor || "#ffffff",
              }}
            >
              {cms.hero.subtitle}
            </p>
            <div className="hero-buttons">
              <Link
                to={cms.hero.primaryLink || "/women"}
                className="btn btn-light"
                style={{
                  backgroundColor: cms.appearance?.primaryButtonBackground || "#ffffff",
                  color: cms.appearance?.primaryButtonText || "#24231f",
                  borderColor: cms.appearance?.primaryButtonBorder || "#ffffff",
                }}
              >
                {cms.hero.primaryText} <ArrowRight size={16} />
              </Link>
              <Link
                to={cms.hero.secondaryLink || "/men"}
                className="btn btn-outline-light"
                style={{
                  backgroundColor: cms.appearance?.secondaryButtonBackground || "transparent",
                  color: cms.appearance?.secondaryButtonText || "#ffffff",
                  borderColor: cms.appearance?.secondaryButtonBorder || "#ffffff",
                }}
              >
                {cms.hero.secondaryText}
              </Link>
            </div>
          </div>
          <div className="hero-counter">01 <span>/</span> 03</div>
        </section>
      )}

      <div className="benefit-strip">
        <span><Truck /> FREE SHIPPING ABOVE ₹1,999</span>
        <span><RefreshCw /> EASY 7-DAY RETURNS</span>
        <span><ShieldCheck /> SECURE CHECKOUT</span>
        <span><Star /> MADE FOR EVERYDAY</span>
      </div>

      {(Array.isArray(cms.sections) ? cms.sections : DEFAULT_HOMEPAGE_CMS.sections)
        .filter((section) => section.enabled)
        .map((section) => (
          <div key={section.id}>
            {sectionContent[section.id] || null}
          </div>
        ))}
    </main>
  );
}


function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return done
    ? <p className="success-message">Thank you! You're on the list.</p>
    : (
      <form
        className="newsletter-form"
        onSubmit={e => {
          e.preventDefault();
          if (email.includes("@")) setDone(true);
        }}
      >
        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" />
        <button type="submit">SUBSCRIBE <ArrowRight size={16} /></button>
      </form>
    );
}

function ListingPage({ products, wishlist, toggleWish, quickAdd }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const path = location.pathname;
  const initialSearch = params.get("search") || "";

  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");
  const [category, setCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const title = path === "/women" ? "Women's collection"
    : path === "/men" ? "Men's collection"
      : path === "/new-arrivals" ? "New arrivals"
        : path === "/sale" ? "The Varahaa Boutique & Fancy sale"
          : "Shop all";

  const filtered = useMemo(() => {
    let list = products.filter(p => (
      path === "/women" ? p.category === "Women"
        : path === "/men" ? p.category === "Men"
          : path === "/sale" ? p.oldPrice > p.price
            : true
    ));

    if (category !== "All") list = list.filter(p => p.type === category);

    if (search) {
      list = list.filter(p =>
        (p.name + " " + p.category + " " + p.type).toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [products, path, category, search, sort]);

  const types = ["All", ...new Set(
    products
      .filter(p => path === "/women" ? p.category === "Women" : path === "/men" ? p.category === "Men" : true)
      .map(p => p.type)
  )];

  return <main className="listing-page page-width">
    <div className="breadcrumbs">
      <Link to="/">HOME</Link><ChevronRight size={13} /><span>{title.toUpperCase()}</span>
    </div>

    <div className="listing-intro">
      <span className="eyebrow">THE Varahaa Boutique & Fancy COLLECTION</span>
      <h1>{title}</h1>
      <p>Find the pieces that make every day feel a little more considered.</p>
    </div>

    <div className="listing-toolbar">
      <span>{filtered.length} PRODUCTS</span>
      <div className="toolbar-actions">
        <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal size={16} /> FILTER
        </button>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>
    </div>

    {showFilters && (
      <div className="filter-panel">
        <label>SEARCH<input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search this collection" /></label>
        <div>
          <span>SHOP BY TYPE</span>
          <div className="filter-chips">
            {types.map(t => (
              <button className={category === t ? "selected" : ""} key={t} onClick={() => setCategory(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    )}

    {filtered.length ? (
      <div className="product-grid listing-grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} wished={wishlist.includes(p.id)} onWish={toggleWish} onAdd={quickAdd} />
        ))}
      </div>
    ) : (
      <div className="empty-state">
        <h2>No products found</h2>
        <p>Try changing your search or filters.</p>
        <button className="btn btn-dark" onClick={() => { setSearch(""); setCategory("All"); }}>CLEAR FILTERS</button>
      </div>
    )}
  </main>;
}

const REVIEW_STORAGE_KEY = "Varahaa Boutique & Fancy_product_reviews_v1";

function ProductReviewSection({ product }) {
  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    customerName: "", email: "", rating: 5, title: "", comment: ""
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sync = () => {
      try {
        setReviews(JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "[]"));
      } catch {
        setReviews([]);
      }
    };

    window.addEventListener("Varahaa Boutique & Fancy-reviews-updated", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("Varahaa Boutique & Fancy-reviews-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const approved = reviews.filter(r =>
    String(r.productId) === String(product.id) && r.status === "Approved"
  );

  const average = approved.length
    ? (approved.reduce((sum, r) => sum + Number(r.rating || 0), 0) / approved.length).toFixed(1)
    : "—";

  const submit = (event) => {
    event.preventDefault();

    const all = (() => {
      try {
        return JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "[]");
      } catch {
        return [];
      }
    })();

    const item = {
      id: `REV-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      ...form,
      createdAt: new Date().toISOString(),
      status: "Pending"
    };

    const next = [item, ...all];
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("Varahaa Boutique & Fancy-reviews-updated"));
    setReviews(next);
    setForm({ customerName: "", email: "", rating: 5, title: "", comment: "" });
    setMessage("Thank you. Your review has been submitted and is awaiting approval.");
  };

  return <section className="product-reviews">
    <div className="product-reviews-heading">
      <div>
        <span className="eyebrow">THE Varahaa Boutique & Fancy COMMUNITY</span>
        <h2>Customer reviews</h2>
      </div>
      <div className="product-review-average">
        <b>★ {average}</b>
        <span>{approved.length} approved {approved.length === 1 ? "review" : "reviews"}</span>
      </div>
    </div>

    {approved.length ? (
      <div className="approved-review-list">
        {approved.map(r => (
          <article key={r.id}>
            <div className="approved-review-top">
              <b>{r.customerName}</b>
              <span>{"★".repeat(Number(r.rating))}{"☆".repeat(5 - Number(r.rating))}</span>
            </div>
            {r.title && <strong>{r.title}</strong>}
            <p>{r.comment}</p>
            <small>{new Date(r.createdAt).toLocaleDateString()}</small>
          </article>
        ))}
      </div>
    ) : (
      <p className="no-product-reviews">No approved reviews yet. Be the first to share your thoughts.</p>
    )}

    <form className="product-review-form" onSubmit={submit}>
      <h3>Write a review</h3>
      <p>Your review will appear after it has been approved by our team.</p>

      <div className="product-review-form-grid">
        <label>Your name<input required maxLength="70" value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} /></label>
        <label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
      </div>

      <label>Your rating
        <select value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })}>
          {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} {n === 1 ? "star" : "stars"}</option>)}
        </select>
      </label>

      <label>Review title<input maxLength="100" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Summarise your experience" /></label>
      <label>Your review<textarea required minLength="10" maxLength="1200" rows="4" value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} placeholder="What did you like about this product?" /></label>

      <button className="btn btn-dark" type="submit">SUBMIT REVIEW</button>
      {message && <span className="product-review-message">{message}</span>}
    </form>
  </section>;
}

function ProductDetails({ products, wishlist, toggleWish, addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");

  if (!product) {
    return <div className="empty-state"><h2>Product not found</h2><Link to="/collections">Continue shopping</Link></div>;
  }

  return <main className="detail-page page-width">
    <div className="breadcrumbs">
      <Link to="/">HOME</Link><ChevronRight size={13} />
      <Link to="/collections">COLLECTIONS</Link><ChevronRight size={13} />
      <span>{product.name.toUpperCase()}</span>
    </div>

    <div className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={product.name} /></div>

      <div className="detail-info">
        <span className="eyebrow">{product.category.toUpperCase()} / {product.type.toUpperCase()}</span>
        <h1>{product.name}</h1>

        <div className="detail-price">
          <b>{money(product.price)}</b>
          {product.oldPrice && <del>{money(product.oldPrice)}</del>}
          <span>Inclusive of all taxes</span>
        </div>

        <p className="detail-description">{product.description}</p>

        <div className="detail-color"><b>COLOUR</b><span>{product.color}</span></div>
        <div className="size-heading"><b>SELECT SIZE</b><button onClick={() => setTab("size")}>SIZE GUIDE</button></div>

        <div className="size-options">
          {(product.sizes || ["S", "M", "L", "XL"]).map(s => (
            <button key={s} className={size === s ? "selected" : ""} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>

        <div className="qty-row">
          <b>QUANTITY</b>
          <div>
            <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
            <span>{qty}</span>
            <button onClick={() => setQty(Math.min(10, qty + 1))}><Plus size={14} /></button>
          </div>
        </div>

        <div className="detail-actions">
          <button
            className="btn btn-dark"
            onClick={() => {
              if (!size) {
                alert("Please select a size first.");
                return;
              }
              addToCart(product, size, qty);
            }}
          >
            ADD TO BAG <ShoppingBag size={17} />
          </button>
          <button className={`detail-wish ${wishlist.includes(product.id) ? "active" : ""}`} onClick={() => toggleWish(product.id)}>
            <Heart fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="delivery-note">
          <Truck />
          <div>
            <b>Delivery & returns</b>
            <span>Free shipping above ₹1,999. Easy 7-day returns on eligible items.</span>
          </div>
        </div>

        <div className="detail-tabs">
          <button className={tab === "description" ? "active" : ""} onClick={() => setTab("description")}>DESCRIPTION</button>
          <button className={tab === "size" ? "active" : ""} onClick={() => setTab("size")}>SIZE GUIDE</button>
          <button className={tab === "care" ? "active" : ""} onClick={() => setTab("care")}>CARE</button>
        </div>

        <p className="tab-content">
          {tab === "description"
            ? product.description
            : tab === "size"
              ? "Please refer to the size selection above. If you are between sizes, we recommend choosing the larger size."
              : "Follow the care label on the garment. Wash with similar colours and avoid harsh detergents."}
        </p>
      </div>
    </div>

    <ProductReviewSection product={product} />
  </main>;
}

function CartPage({ cart, setCart }) {
  const update = (key, delta) => setCart(c => c.map(x =>
    x.key === key ? { ...x, qty: Math.max(1, x.qty + delta) } : x
  ));

  const remove = key => setCart(c => c.filter(x => x.key !== key));
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;

  return <main className="page-width cart-page">
    <div className="listing-intro">
      <span className="eyebrow">YOUR Varahaa Boutique & Fancy BAG</span>
      <h1>Shopping bag</h1>
      <p>{cart.length} {cart.length === 1 ? "item" : "items"} in your bag</p>
    </div>

    {!cart.length ? (
      <div className="empty-state">
        <ShoppingBag size={38} />
        <h2>Your bag is waiting</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/collections" className="btn btn-dark">START SHOPPING <ArrowRight size={16} /></Link>
      </div>
    ) : (
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div className="cart-item" key={item.key}>
              <Link to={`/products/${item.id}`}><img src={item.image} alt={item.name} /></Link>
              <div className="cart-item-info">
                <Link to={`/products/${item.id}`}><b>{item.name}</b></Link>
                <span>Colour: {item.color} · Size: {item.size}</span>
                <b>{money(item.price)}</b>
                <div className="cart-qty">
                  <button onClick={() => update(item.key, -1)}><Minus size={13} /></button>
                  <span>{item.qty}</span>
                  <button onClick={() => update(item.key, 1)}><Plus size={13} /></button>
                  <button className="remove-item" onClick={() => remove(item.key)}><Trash2 size={15} /> REMOVE</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="order-summary">
          <h3>ORDER SUMMARY</h3>
          <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
          <div><span>Shipping</span><b>{shipping === 0 ? "FREE" : money(shipping)}</b></div>
          <div className="summary-total"><span>Total</span><b>{money(subtotal + shipping)}</b></div>
          {subtotal > 0 && subtotal < 1999 && <p className="shipping-hint">You're {money(1999 - subtotal)} away from free shipping.</p>}
          <Link className="btn btn-dark checkout-btn" to="/checkout">PROCEED TO CHECKOUT <ArrowRight size={16} /></Link>
          <p className="secure-note"><ShieldCheck size={15} /> Secure checkout</p>
        </aside>
      </div>
    )}
  </main>;
}

function WishlistPage({ products, wishlist, toggleWish, quickAdd }) {
  const saved = products.filter(p => wishlist.includes(p.id));

  return <main className="page-width listing-page">
    <div className="listing-intro">
      <span className="eyebrow">SAVED FOR LATER</span>
      <h1>Your wishlist</h1>
      <p>Your favourite pieces, all in one place.</p>
    </div>

    {saved.length ? (
      <div className="product-grid">
        {saved.map(p => <ProductCard key={p.id} product={p} wished onWish={toggleWish} onAdd={quickAdd} />)}
      </div>
    ) : (
      <div className="empty-state">
        <Heart size={38} />
        <h2>Your wishlist is empty</h2>
        <p>Save the pieces you love and find them here.</p>
        <Link className="btn btn-dark" to="/collections">EXPLORE COLLECTIONS</Link>
      </div>
    )}
  </main>;
}


function AccountPage() {
  const [mode, setMode] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("varahaa_access_token"))
  );

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const getUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("varahaa_user") || "{}"
      );
    } catch {
      return {};
    }
  };

  const [user, setUser] = useState(getUser);

  useEffect(() => {
  const token = localStorage.getItem("varahaa_access_token");

  if (!token) {
    setIsLoggedIn(false);
    return;
  }

  const fetchProfile = async () => {
    try {
      const response = await api.get("/customers/me");

      const profile = response.data?.data ?? response.data;

      setUser(profile);

      localStorage.setItem(
        "varahaa_user",
        JSON.stringify(profile)
      );

      setIsLoggedIn(true);
    } catch (err) {
      console.error("Profile loading failed:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("varahaa_access_token");
        localStorage.removeItem("varahaa_user");
        setUser({});
        setIsLoggedIn(false);
      } else {
        setError("Unable to load your profile. Please try again.");
      }
    }
  };

  fetchProfile();
}, []);

  const update = (key, value) => {
    setForm((old) => ({
      ...old,
      [key]: value,
    }));
  };

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "register") {
        await api.post("/auth/register", {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          password: form.password,
        });

        setSuccess("Registration successful! Please sign in.");

        setMode("login");

        setForm((old) => ({
          ...old,
          fullName: "",
          phone: "",
          password: "",
        }));
      } else {
        const response = await api.post("/auth/login", {
          email: form.email.trim(),
          password: form.password,
        });

        const loginData = response.data?.data;
        const token = loginData?.accessToken;

        if (!token) {
          throw new Error("Access token not received from server.");
        }

        localStorage.setItem("varahaa_access_token", token);

        const userData = {
          userId: loginData.userId,
          fullName: loginData.fullName,
          email: loginData.email,
          role: loginData.role,
        };

        localStorage.setItem(
          "varahaa_user",
          JSON.stringify(userData)
        );

        setUser(userData);
        setIsLoggedIn(true);
        setSuccess("Login successful!");

        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      await api.post("/auth/logout");
    } catch (err) {
      setError(
        "Server logout could not be confirmed. Your local session will still be cleared."
      );
      console.error("Logout failed:", err);
    } finally {
      localStorage.removeItem("varahaa_access_token");
      localStorage.removeItem("varahaa_user");

      setUser({});
      setIsLoggedIn(false);
      setMode("login");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        password: "",
      });

      setLoading(false);
    }
  }

  // Logged-in customer account
  if (isLoggedIn) {
    return (
      <main className="account-page">
        <div className="account-card">
          <span className="eyebrow">VARAHAA BOUTIQUE & FANCY</span>

          <h1>Welcome, {user.fullName || "Customer"}!</h1>

          <p>You are successfully logged in.</p>

          <div className="account-user-details">
            <div>
              <strong>Full Name</strong>
              <p>{user.fullName || "Not available"}</p>
            </div>

            <div>
              <strong>Email Address</strong>
              <p>{user.email || "Not available"}</p>
            </div>

            <div>
              <strong>Account Type</strong>
              <p>{user.role || "CUSTOMER"}</p>
            </div>
          </div>

          {error && (
            <p className="checkout-error">{error}</p>
          )}

          <Link
            to="/account/orders"
            className="btn btn-dark"
          >
            VIEW MY ORDERS
            <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            className="btn btn-dark"
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? "PLEASE WAIT..." : "LOG OUT"}
          </button>
        </div>
      </main>
    );
  }

  // Login and registration page
  return (
    <main className="account-page">
      <div className="account-card">
        <span className="eyebrow">
          WELCOME TO VARAHAA BOUTIQUE & FANCY
        </span>

        <h1>
          {mode === "login"
            ? "Sign in"
            : "Create an account"}
        </h1>

        <p>Access your orders, saved pieces and more.</p>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <label>
                FULL NAME
                <input
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    update("fullName", e.target.value)
                  }
                  placeholder="Your name"
                />
              </label>

              <label>
                PHONE NUMBER
                <input
                  required
                  type="tel"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) =>
                    update(
                      "phone",
                      e.target.value.replace(/\D/g, "")
                    )
                  }
                  placeholder="10-digit mobile number"
                />
              </label>
            </>
          )}

          <label>
            EMAIL ADDRESS
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) =>
                update("email", e.target.value)
              }
              placeholder="you@example.com"
            />
          </label>

          <label>
            PASSWORD
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) =>
                update("password", e.target.value)
              }
              placeholder="Enter your password"
            />
          </label>

          {error && (
            <p className="checkout-error">{error}</p>
          )}

          {success && (
            <p className="auth-success">{success}</p>
          )}

          <button
            className="btn btn-dark"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "PLEASE WAIT..."
              : mode === "login"
                ? "SIGN IN"
                : "CREATE ACCOUNT"}

            <ArrowRight size={16} />
          </button>
        </form>

        <p className="switch-auth">
          {mode === "login"
            ? "New to Varahaa Boutique & Fancy?"
            : "Already have an account?"}

          {" "}

          <button
            type="button"
            onClick={() => {
              setMode(
                mode === "login" ? "register" : "login"
              );
              setError("");
              setSuccess("");
            }}
          >
            {mode === "login"
              ? "Create an account"
              : "Sign in"}
          </button>
        </p>

        <Link
          className="account-orders-link"
          to="/account/orders"
        >
          View order history
        </Link>
      </div>
    </main>
  );
}


function CheckoutPage({ cart, onPlaceOrder }) {
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;

  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "",
    state: "Tamil Nadu", pincode: "", payment: "Cash on Delivery"
  });

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [errors, setErrors] = useState("");

  const update = (key, value) => setForm(old => ({ ...old, [key]: value }));

  function validateCoupon(rawCode, customer = form) {
    const code = rawCode.trim().toUpperCase();
    if (!code) return { error: "Enter a coupon code." };

    const coupons = readLocal("Varahaa Boutique & Fancy_promotions_v1", []);
    const coupon = coupons.find(item => String(item.code).toUpperCase() === code);

    if (!coupon) return { error: "This coupon code is not valid." };

    const now = Date.now();

    if (!coupon.enabled) return { error: "This coupon is currently disabled." };
    if (coupon.startsAt && new Date(coupon.startsAt).getTime() > now) return { error: "This coupon is not active yet." };
    if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < now) return { error: "This coupon has expired." };
    if (coupon.usageLimit && Number(coupon.usedCount || 0) >= Number(coupon.usageLimit)) return { error: "This coupon has reached its usage limit." };
    if (subtotal < Number(coupon.minOrder || 0)) return { error: `Minimum order of ${money(coupon.minOrder)} is required.` };
    if (coupon.scope === "category" && !cart.some(item => item.category === coupon.category)) return { error: "This coupon does not apply to the products in your bag." };
    if (coupon.scope === "products" && !(coupon.productIds || []).some(id => cart.some(item => String(item.id) === String(id)))) return { error: "This coupon does not apply to the products in your bag." };

    if (customer.email || customer.phone) {
      const orders = readLocal("Varahaa Boutique & Fancy_demo_orders_v1", []);
      const usedByCustomer = orders.filter(order =>
        order.couponCode === code &&
        (
          (customer.email && order.customer?.email?.toLowerCase() === customer.email.toLowerCase()) ||
          (customer.phone && order.customer?.phone === customer.phone)
        )
      ).length;

      if (usedByCustomer >= Number(coupon.perCustomerLimit || 1)) {
        return { error: "You have already used this coupon the maximum number of times." };
      }
    }

    const eligibleSubtotal = coupon.scope === "category"
      ? cart.filter(item => item.category === coupon.category).reduce((sum, item) => sum + item.price * item.qty, 0)
      : coupon.scope === "products"
        ? cart.filter(item => (coupon.productIds || []).some(id => String(id) === String(item.id))).reduce((sum, item) => sum + item.price * item.qty, 0)
        : subtotal;

    const discount = coupon.discountType === "percentage"
      ? Math.round(eligibleSubtotal * Number(coupon.discountValue) / 100)
      : Math.min(eligibleSubtotal, Number(coupon.discountValue));

    if (discount <= 0) return { error: "This coupon cannot be applied to the current bag." };

    return { coupon, discount };
  }

  function applyCoupon() {
    const result = validateCoupon(couponInput);

    if (result.error) {
      setAppliedCoupon(null);
      setCouponMessage(result.error);
      return;
    }

    setAppliedCoupon({ code: result.coupon.code, discount: result.discount });
    setCouponMessage(`${result.coupon.code} applied successfully.`);
  }

  function submit(e) {
    e.preventDefault();

    if (!cart.length) {
      navigate("/collections");
      return;
    }

    if (form.phone.length < 10 || form.pincode.length < 6) {
      setErrors("Enter a valid 10-digit phone number and 6-digit PIN code.");
      return;
    }

    let discount = 0;
    let couponCode = "";

    if (appliedCoupon) {
      const result = validateCoupon(appliedCoupon.code, form);

      if (result.error) {
        setAppliedCoupon(null);
        setCouponMessage(result.error);
        return;
      }

      discount = result.discount;
      couponCode = result.coupon.code;

      const coupons = readLocal("Varahaa Boutique & Fancy_promotions_v1", []);
      localStorage.setItem(
        "Varahaa Boutique & Fancy_promotions_v1",
        JSON.stringify(coupons.map(c =>
          c.code === couponCode ? { ...c, usedCount: Number(c.usedCount || 0) + 1 } : c
        ))
      );

      window.dispatchEvent(new Event("Varahaa Boutique & Fancy-promotions-updated"));
    }

    const total = Math.max(0, subtotal + shipping - discount);
    const order = onPlaceOrder(form, { subtotal, shipping, discount, couponCode, total });

    navigate(`/order-success/${order.id}`);
  }

  if (!cart.length) {
    return <main className="page-width empty-state">
      <h2>Your bag is empty</h2>
      <Link to="/collections" className="btn btn-dark">CONTINUE SHOPPING</Link>
    </main>;
  }

  const total = Math.max(0, subtotal + shipping - (appliedCoupon?.discount || 0));

  return <main className="page-width checkout-page">
    <div className="listing-intro">
      <span className="eyebrow">ALMOST YOURS</span>
      <h1>Checkout</h1>
      <p>Complete your delivery details to place a demo order.</p>
    </div>

    <form className="checkout-layout" onSubmit={submit}>
      <section className="checkout-form">
        <div className="checkout-section">
          <h2>Contact information</h2>
          <div className="checkout-fields">
            <label>FULL NAME<input required value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your full name" /></label>
            <label>EMAIL ADDRESS<input required type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" /></label>
            <label>PHONE NUMBER<input required inputMode="numeric" maxLength="10" value={form.phone} onChange={e => update("phone", e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" /></label>
          </div>
        </div>

        <div className="checkout-section">
          <h2>Delivery address</h2>
          <div className="checkout-fields">
            <label className="field-wide">ADDRESS<input required value={form.address} onChange={e => update("address", e.target.value)} placeholder="House no., street, area" /></label>
            <label>CITY<input required value={form.city} onChange={e => update("city", e.target.value)} placeholder="City" /></label>
            <label>STATE<input required value={form.state} onChange={e => update("state", e.target.value)} /></label>
            <label>PIN CODE<input required inputMode="numeric" maxLength="6" value={form.pincode} onChange={e => update("pincode", e.target.value.replace(/\D/g, ""))} placeholder="6-digit PIN code" /></label>
          </div>
        </div>

        <div className="checkout-section">
          <h2>Discount code</h2>
          <div className="checkout-coupon-row">
            <input aria-label="Coupon code" value={couponInput} onChange={e => setCouponInput(e.target.value.toUpperCase())} placeholder="Enter coupon code" />
            <button type="button" className="btn btn-outline-dark" onClick={applyCoupon}>APPLY</button>
            {appliedCoupon && (
              <button type="button" className="checkout-remove-coupon" onClick={() => {
                setAppliedCoupon(null);
                setCouponMessage("Coupon removed.");
              }}>
                REMOVE
              </button>
            )}
          </div>
          {couponMessage && (
            <p className={`checkout-coupon-message ${appliedCoupon ? "success" : "error"}`}>
              {couponMessage}
            </p>
          )}
        </div>

        <div className="checkout-section">
          <h2>Payment method</h2>
          <label className="payment-choice">
            <input type="radio" checked={form.payment === "Cash on Delivery"} onChange={() => update("payment", "Cash on Delivery")} />
            Cash on Delivery <span>Available in this frontend demo</span>
          </label>
          <label className="payment-choice disabled-choice">
            <input type="radio" checked={form.payment === "Online Payment"} onChange={() => update("payment", "Online Payment")} />
            Online payment <span>Will be enabled with payment gateway integration</span>
          </label>
        </div>

        {errors && <p className="checkout-error">{errors}</p>}

        <p className="checkout-demo-note">
          Demo checkout only: this creates a local sample order. No payment is collected and no delivery request is sent.
        </p>

        <button className="btn btn-dark checkout-submit">
          PLACE DEMO ORDER <ArrowRight size={16} />
        </button>
      </section>

      <aside className="order-summary">
        <h3>YOUR ORDER</h3>

        {cart.map(item => (
          <div className="checkout-summary-item" key={item.key}>
            <img src={item.image} alt="" />
            <div>
              <b>{item.name}</b>
              <span>Size {item.size} · Qty {item.qty}</span>
            </div>
            <strong>{money(item.price * item.qty)}</strong>
          </div>
        ))}

        <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
        <div><span>Shipping</span><b>{shipping ? money(shipping) : "FREE"}</b></div>

        {appliedCoupon && (
          <div className="checkout-discount">
            <span>Discount ({appliedCoupon.code})</span>
            <b>−{money(appliedCoupon.discount)}</b>
          </div>
        )}

        <div className="summary-total"><span>Total</span><b>{money(total)}</b></div>
      </aside>
    </form>
  </main>;
}

function OrderSuccessPage() {
  const { id } = useParams();
  const order = readLocal("Varahaa Boutique & Fancy_demo_orders_v1", []).find(item => String(item.id) === String(id));

  return <main className="page-width order-success">
    <div className="success-mark">✓</div>
    <span className="eyebrow">ORDER PLACED</span>
    <h1>Thank you for choosing Varahaa Boutique & Fancy.</h1>
    <p>Your demo order has been saved in this browser.</p>

    {order && (
      <div className="success-order-card">
        <span>ORDER REFERENCE</span><b>{order.id}</b>
        <span>ORDER TOTAL</span><b>{money(order.total)}</b>
        <span>PAYMENT</span><b>{order.payment}</b>
      </div>
    )}

    <div className="success-actions">
      <Link className="btn btn-dark" to="/account/orders">VIEW ORDER HISTORY</Link>
      <Link className="btn btn-outline-dark" to="/collections">CONTINUE SHOPPING</Link>
    </div>
  </main>;
}

function OrderHistoryPage() {
  const orders = readLocal("Varahaa Boutique & Fancy_demo_orders_v1", []);

  return <main className="page-width order-history">
    <div className="listing-intro">
      <span className="eyebrow">YOUR Varahaa Boutique & Fancy ACCOUNT</span>
      <h1>Order history</h1>
      <p>Orders placed in this browser demo.</p>
    </div>

    {orders.length ? (
      <div className="history-list">
        {orders.map(order => (
          <article className="history-card" key={order.id}>
            <div><span>ORDER #{order.id}</span><b>{new Date(order.createdAt).toLocaleDateString("en-IN")}</b></div>
            <div><span>ITEMS</span><b>{order.items.reduce((n, item) => n + item.qty, 0)}</b></div>
            <div><span>TOTAL</span><b>{money(order.total)}</b></div>
            <div><span>STATUS</span><b className="demo-order-status">Demo order</b></div>
          </article>
        ))}
      </div>
    ) : (
      <div className="empty-state">
        <ShoppingBag size={34} />
        <h2>No orders yet</h2>
        <p>Your placed demo orders will appear here.</p>
        <Link to="/collections" className="btn btn-dark">START SHOPPING</Link>
      </div>
    )}
  </main>;
}

const readLocal = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function InfoPage({ title, pageId }) {
  const [page, setPage] = useState(() => readWebsitePages().find(item => item.id === pageId));

  useEffect(() => {
    const sync = () => setPage(readWebsitePages().find(item => item.id === pageId));

    window.addEventListener(WEBSITE_PAGES_EVENT, sync);
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);

    return () => {
      window.removeEventListener(WEBSITE_PAGES_EVENT, sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
    };
  }, [pageId]);

  const current = page || {
    title,
    published: true,
    content: "We're here to help with your orders, products and shopping experience."
  };

  if (current.published === false) {
    return <main className="page-width info-page">
      <span className="eyebrow">Varahaa Boutique & Fancy CUSTOMER CARE</span>
      <h1>Page unavailable</h1>
      <p>This page is currently being updated. Please check back soon.</p>
      <Link to="/collections" className="btn btn-dark">CONTINUE SHOPPING</Link>
    </main>;
  }

  const paragraphs = (current.content || "").split(/\n\s*\n/);

  return <main className="page-width info-page">
    <span className="eyebrow">Varahaa Boutique & Fancy CUSTOMER CARE</span>
    <h1>{current.title || title}</h1>
    <div className="info-page-content">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split("\n").map((line, lineIndex) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < paragraph.split("\n").length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </div>
    <Link to="/collections" className="btn btn-dark">CONTINUE SHOPPING</Link>
  </main>;
}

function StoreApp() {
  const [homepageCms, setHomepageCms] = useState(() => readHomepageCMS());
  const [cart, setCart] = useState(() => readLocal("Varahaa Boutique & Fancy_cart_v1", []));
  const [wishlist, setWishlist] = useState(() => readLocal("Varahaa Boutique & Fancy_wishlist_v1", []));

  const [productsState, setProductsState] = useState(() => {
    const admin = readLocal("Varahaa Boutique & Fancy_admin_products_v1", null);

    return admin
      ? admin
          .filter(p => p.status !== "Draft" && !(p.hideWhenOutOfStock && Number(p.stock || 0) <= 0))
          .map(p => ({
            ...p,
            color: p.color || "As shown",
            sizes: p.sizes || ["S", "M", "L", "XL"],
            description: p.description || "A considered Varahaa Boutique & Fancy wardrobe essential."
          }))
      : products;
  });

  const [toast, setToast] = useState("");

  useEffect(() => {
    const syncHomepage = () => setHomepageCms(readHomepageCMS());

    window.addEventListener("Varahaa Boutique & Fancy-homepage-updated", syncHomepage);
    window.addEventListener("storage", syncHomepage);
    window.addEventListener("focus", syncHomepage);

    return () => {
      window.removeEventListener("Varahaa Boutique & Fancy-homepage-updated", syncHomepage);
      window.removeEventListener("storage", syncHomepage);
      window.removeEventListener("focus", syncHomepage);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("Varahaa Boutique & Fancy_cart_v1", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("Varahaa Boutique & Fancy_wishlist_v1", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    const sync = () => {
      const admin = readLocal("Varahaa Boutique & Fancy_admin_products_v1", null);

      if (admin) {
        setProductsState(
          admin
            .filter(p => p.status !== "Draft" && !(p.hideWhenOutOfStock && Number(p.stock || 0) <= 0))
            .map(p => ({
              ...p,
              color: p.color || "As shown",
              sizes: p.sizes || ["S", "M", "L", "XL"],
              description: p.description || "A considered Varahaa Boutique & Fancy wardrobe essential."
            }))
        );
      }
    };

    window.addEventListener("Varahaa Boutique & Fancy-products-updated", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("Varahaa Boutique & Fancy-products-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const notify = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__varahaaToast);
    window.__varahaaToast = window.setTimeout(() => setToast(""), 2200);
  };

  const toggleWish = (id) => {
    setWishlist(w => {
      const exists = w.includes(id);
      notify(exists ? "Removed from wishlist" : "Added to wishlist");
      return exists ? w.filter(x => x !== id) : [...w, id];
    });
  };

  const addToCart = (product, size = "M", qty = 1) => {
    if (Number(product.stock) === 0) {
      notify("This item is currently out of stock");
      return;
    }

    setCart(c => {
      const key = `${product.id}-${size}`;
      const found = c.find(x => x.key === key);

      return found
        ? c.map(x => x.key === key ? { ...x, qty: Math.min(10, x.qty + qty) } : x)
        : [...c, { ...product, key, size, qty }];
    });

    notify("Added to your bag");
  };

  const quickAdd = (product) => addToCart(product, product.sizes?.[0] || "M", 1);

  const placeOrder = (customer, totals) => {
    const orders = readLocal("Varahaa Boutique & Fancy_demo_orders_v1", []);

    const order = {
      id: `AU${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      customer,
      payment: customer.payment,
      items: cart.map(({ id, name, price, image, size, qty }) => ({
        id, name, price, image, size, qty
      })),
      ...totals
    };

    localStorage.setItem("Varahaa Boutique & Fancy_demo_orders_v1", JSON.stringify([order, ...orders]));
    setCart([]);

    return order;
  };

  const cartCount = cart.reduce((s, x) => s + x.qty, 0);

  return <BrowserRouter>
    <Header cartCount={cartCount} wishCount={wishlist.length} homepageCms={homepageCms} />

    <Routes>
      <Route path="/" element={
        <Home
          products={productsState}
          wishlist={wishlist}
          toggleWish={toggleWish}
          quickAdd={quickAdd}
          homepageCms={homepageCms}
        />
      } />

      <Route path="/women" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />
      <Route path="/men" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />
      <Route path="/collections" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />
      <Route path="/new-arrivals" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />
      <Route path="/sale" element={<ListingPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />

      <Route path="/products/:id" element={
        <ProductDetails
          products={productsState}
          wishlist={wishlist}
          toggleWish={toggleWish}
          addToCart={addToCart}
        />
      } />

      <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} onPlaceOrder={placeOrder} />} />
      <Route path="/order-success/:id" element={<OrderSuccessPage />} />
      <Route path="/wishlist" element={<WishlistPage products={productsState} wishlist={wishlist} toggleWish={toggleWish} quickAdd={quickAdd} />} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/account/orders" element={<OrderHistoryPage />} />
      <Route path="/admin/*" element={<Admin />} />

      {[
        { id: "shipping", title: "Shipping & Delivery" },
        { id: "returns", title: "Returns & Refunds" },
        { id: "faqs", title: "Frequently Asked Questions" },
        { id: "contact", title: "Contact Us" },
        { id: "about", title: "About Us" },
        { id: "privacy", title: "Privacy Policy" },
        { id: "terms", title: "Terms & Conditions" }
      ].map(page => (
        <Route
          key={page.id}
          path={`/${page.id}`}
          element={<InfoPage title={page.title} pageId={page.id} />}
        />
      ))}

      <Route path="*" element={<InfoPage title="Page not found" />} />
    </Routes>

    <Footer />
    <Toast message={toast} />
  </BrowserRouter>;
}

export default StoreApp;
