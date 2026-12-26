import { useEffect, useMemo, useState } from "react";
import {
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tags,
  Settings,
  LogOut,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Upload,
  Menu,
  ArrowUpRight,
  IndianRupee,
  Boxes,
  TrendingUp,
  Eye,
  RefreshCw,
  PanelsTopLeft,
  TicketPercent,
  FileText,
  Link2,
  Star,
  BarChart3,
} from "lucide-react";

import "./Admin.css";
import HomepageCMS from "./HomepageCMS.jsx";
import PromotionsPage from "./PromotionsPage.jsx";
import WebsitePages from "./WebsitePages.jsx";
import NavigationFooter from "./NavigationFooter.jsx";
import InventoryPage from "./InventoryPage.jsx";
import ReviewManagement from "./ReviewManagement.jsx";
import ReportsAnalytics from "./ReportsAnalytics.jsx";

const STORAGE_KEY = "Varahaa Boutique & Fancy_admin_products_v1";
const ORDER_KEY = "Varahaa Boutique & Fancy_demo_orders_v1";
const CATEGORY_KEY = "Varahaa Boutique & Fancy_admin_categories_v1";

const seedCategories = [
  {
    id: 1,
    name: "Women",
    description: "Women's fashion and clothing",
    status: "Active",
  },
  {
    id: 2,
    name: "Men",
    description: "Men's fashion and clothing",
    status: "Active",
  },
  {
    id: 3,
    name: "Unisex",
    description: "Fashion for everyone",
    status: "Active",
  },
  {
    id: 4,
    name: "Accessories",
    description: "Everyday fashion accessories",
    status: "Active",
  },
];

const seedProducts = [
  {
    id: 1,
    name: "The Everyday Blazer",
    category: "Women",
    type: "Clothing",
    price: 2490,
    oldPrice: 3290,
    tag: "BESTSELLER",
    color: "Sand",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
    description: "A timeless tailored layer designed to move effortlessly from workdays to weekends.",
    stock: 24,
    status: "Active",
  },
  {
    id: 2,
    name: "Essential Linen Shirt",
    category: "Men",
    type: "Clothing",
    price: 1490,
    oldPrice: 1890,
    tag: "NEW",
    color: "Ivory",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85",
    description: "An easy, breathable linen shirt with a relaxed silhouette and refined finish.",
    stock: 24,
    status: "Active",
  },
  {
    id: 3,
    name: "Modern Everyday Dress",
    category: "Women",
    type: "Dresses",
    price: 1990,
    oldPrice: 2490,
    tag: "TRENDING",
    color: "Black",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85",
    description: "A versatile dress with clean lines and a flattering shape for everyday dressing.",
    stock: 24,
    status: "Active",
  },
  {
    id: 4,
    name: "Classic Urban Jacket",
    category: "Men",
    type: "Outerwear",
    price: 2890,
    oldPrice: 3590,
    tag: "LIMITED",
    color: "Olive",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    description: "A modern utility-inspired jacket made for layering through the seasons.",
    stock: 24,
    status: "Active",
  },
  {
    id: 5,
    name: "Soft Tailored Trousers",
    category: "Women",
    type: "Bottoms",
    price: 1790,
    oldPrice: 2190,
    tag: "",
    color: "Stone",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1506629905607-d9a9d4f4b1d5?auto=format&fit=crop&w=900&q=85",
    description: "Relaxed tailoring and a clean drape make these trousers an everyday essential.",
    stock: 24,
    status: "Active",
  },
  {
    id: 6,
    name: "Relaxed Cotton Tee",
    category: "Men",
    type: "T-shirts",
    price: 890,
    oldPrice: 1190,
    tag: "VALUE PICK",
    color: "White",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    description: "A soft cotton staple with a relaxed fit that works with everything.",
    stock: 24,
    status: "Active",
  },
  {
    id: 7,
    name: "Weekend Knit Top",
    category: "Women",
    type: "Tops",
    price: 1290,
    oldPrice: 1590,
    tag: "NEW",
    color: "Cream",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1564257577-7a3e3e7f6b6b?auto=format&fit=crop&w=900&q=85",
    description: "A soft-textured knit that brings a little polish to your everyday wardrobe.",
    stock: 24,
    status: "Active",
  },
  {
    id: 8,
    name: "Everyday Overshirt",
    category: "Men",
    type: "Shirts",
    price: 2190,
    oldPrice: 2790,
    tag: "",
    color: "Taupe",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
    description: "A versatile overshirt with a relaxed shape and thoughtful details.",
    stock: 24,
    status: "Active",
  },
  {
    id: 9,
    name: "City Edit Co-ord Set",
    category: "Women",
    type: "Co-ords",
    price: 2690,
    oldPrice: 3290,
    tag: "JUST IN",
    color: "Beige",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    description: "A coordinated two-piece look that makes getting dressed feel effortless.",
    stock: 24,
    status: "Active",
  },
  {
    id: 10,
    name: "Minimal Everyday Polo",
    category: "Men",
    type: "T-shirts",
    price: 1190,
    oldPrice: 1490,
    tag: "",
    color: "Navy",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=900&q=85",
    description: "A clean, easy polo made for smart-casual everyday wear.",
    stock: 24,
    status: "Active",
  },
  {
    id: 11,
    name: "Sculpted Midi Skirt",
    category: "Women",
    type: "Bottoms",
    price: 1590,
    oldPrice: 1990,
    tag: "POPULAR",
    color: "Chocolate",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85",
    description: "A flattering midi skirt with a simple silhouette and easy styling potential.",
    stock: 24,
    status: "Active",
  },
  {
    id: 12,
    name: "Weekend Casual Shirt",
    category: "Men",
    type: "Shirts",
    price: 1690,
    oldPrice: 2090,
    tag: "NEW",
    color: "Blue",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",
    description: "A relaxed shirt that brings comfort and a considered finish together.",
    stock: 24,
    status: "Active",
  },
];

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/* ADMIN LOGIN */


function AdminLogin({ onLogin }) {
  // Change these two values to your preferred login credentials
  const ADMIN_EMAIL = "admin@varahaa.in";
  const ADMIN_PASSWORD = "Admin@123";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const enteredEmail = email.trim().toLowerCase();
    const correctEmail = ADMIN_EMAIL.trim().toLowerCase();

    if (
      enteredEmail === correctEmail &&
      password === ADMIN_PASSWORD
    ) {
      setError("");
      onLogin();
    } else {
      setError("Invalid admin email or password. Please try again.");
    }
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login" onSubmit={submit}>
        <div className="admin-login-header">
          <h2>Admin Login</h2>
          <p>Varahaa Boutique & Fancy</p>
        </div>

        <div className="admin-login-field">
          <label htmlFor="admin-email">Email Address</label>
          <input
            id="admin-email"
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            autoComplete="username"
            required
          />
        </div>

        <div className="admin-login-field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            autoComplete="current-password"
            required
          />
        </div>

        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="admin-primary">
          SIGN IN
        </button>
      </form>
    </div>
  );
}

/* PRODUCT EDITOR */

function ProductEditor({ product, onSave, onClose ,categories }) {
  const [form, setForm] = useState(
    product || {
      name: "",
      category: "Women",
      type: "Clothing",
      price: "",
      oldPrice: "",
      stock: "0",
      status: "Active",
      image: "",
      description: "",
    }
  );

  const [preview, setPreview] = useState(product?.image || "");
  const [imageError, setImageError] = useState("");

  const update = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }));
  };

  function chooseImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please choose an image file.");
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setImageError(
        "Image must be smaller than 1.5 MB for browser storage."
      );
      return;
    }

    setImageError("");

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(String(reader.result));
      update("image", String(reader.result));
    };

    reader.readAsDataURL(file);
  }

  function submit(e) {
    e.preventDefault();

    onSave({
      ...form,
      id: product?.id || Date.now(),
      price: Number(form.price),
      oldPrice: Number(form.oldPrice) || 0,
      stock: Number(form.stock) || 0,
      image:
        form.image ||
        preview ||
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=80",
    });
  }

  return (
    <div
      className="admin-modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="admin-product-modal" onSubmit={submit}>
        <div className="admin-modal-head">
          <div>
            <p className="admin-kicker">CATALOGUE</p>
            <h2>{product ? "Edit product" : "Add new product"}</h2>
          </div>

          <button
            type="button"
            className="admin-icon-btn"
            onClick={onClose}
          >
            <X />
          </button>
        </div>

        <div className="admin-form-grid">
          <label className="admin-field-wide">
            Product name
            <input
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              required
              placeholder="e.g. Relaxed Linen Shirt"
            />
          </label>

          <label>
            Category
            <select
  value={form.category}
  onChange={(e) => update("category", e.target.value)}
>
  {categories.map((category) => (
    <option key={category.id} value={category.name}>
      {category.name}
    </option>
  ))}
</select>
          </label>

          <label>
            Product type
            <input
              value={form.type}
              onChange={(e) => update("type", e.target.value)}
              required
              placeholder="Shirts, Dresses..."
            />
          </label>

          <label>
            Selling price (₹)
            <input
              type="number"
              min="1"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              required
            />
          </label>

          <label>
            Compare-at price (₹)
            <input
              type="number"
              min="0"
              value={form.oldPrice}
              onChange={(e) => update("oldPrice", e.target.value)}
            />
          </label>

          <label>
            Stock quantity
            <input
              type="number"
              min="0"
              value={form.stock}
              onChange={(e) => update("stock", e.target.value)}
              required
            />
          </label>

          <label>
            Status
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value)}
            >
              <option>Active</option>
              <option>Draft</option>
            </select>
          </label>

          <label className="admin-field-wide">
            Description
            <textarea
              rows="3"
              value={form.description || ""}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the product..."
            />
          </label>

          <div className="admin-field-wide">
            <span className="admin-label">Product image</span>

            <div className="admin-upload-area">
              {preview ? (
                <img src={preview} alt="Product preview" />
              ) : (
                <div className="admin-upload-empty">
                  <Upload />
                  <span>Upload a product image</span>
                  <small>JPG, PNG or WEBP · max 1.5 MB</small>
                </div>
              )}

              <label className="admin-upload-btn">
                {preview ? "CHANGE IMAGE" : "CHOOSE IMAGE"}

                <input
                  type="file"
                  accept="image/*"
                  onChange={chooseImage}
                />
              </label>
            </div>

            {imageError && (
              <p className="admin-error">{imageError}</p>
            )}
          </div>
        </div>

        <div className="admin-modal-actions">
          <button
            type="button"
            className="admin-secondary"
            onClick={onClose}
          >
            CANCEL
          </button>

          <button className="admin-primary">
            {product ? "SAVE CHANGES" : "ADD PRODUCT"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ADMIN SIDEBAR AND HEADER */

function AdminShell({ children, onLogout }) {
  const loc = useLocation();
  const [navOpen, setNavOpen] = useState(false);

  const items = [
    {
      to: "/admin",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      to: "/admin/products",
      label: "Products",
      icon: Package,
    },
    {
      to: "/admin/orders",
      label: "Orders",
      icon: ShoppingCart,
    },
    {
      to: "/admin/customers",
      label: "Customers",
      icon: Users,
    },
    {
      to: "/admin/categories",
      label: "Categories",
      icon: Tags,
    },
    {
      to: "/admin/settings",
      label: "Settings",
      icon: Settings,
    },

    {
      to: "/admin/homepage",
      label: "Homepage CMS",
      icon: PanelsTopLeft,
    },
    {
      to: "/admin/promotions",
      label: "Promotions & Coupons",
      icon: TicketPercent,
    },
    {
      to: "/admin/website-pages",
      label: "Website Pages",
      icon: FileText,
    },
    {
      to: "/admin/navigation-footer",
      label: "Navigation & Footer",
      icon: Link2,
    },
    {
      to: "/admin/inventory",
      label: "Advanced Inventory",
      icon: Boxes,
    },
    {
      to: "/admin/reviews",
      label: "Reviews & Feedback",
      icon: Star,
    },
    {
      to: "/admin/reports",
      label: "Reports & Analytics",
      icon: BarChart3,
    },
  ];

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${navOpen ? "show" : ""}`}>
        <Link to="/admin" className="admin-logo">
          Varahaa Boutique & Fancy<span>®</span>
          <small>ADMIN STUDIO</small>
        </Link>

        <p className="admin-nav-label">WORKSPACE</p>

        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setNavOpen(false)}
            className={`admin-nav-link ${
              loc.pathname === item.to ||
              (item.to !== "/admin" &&
                loc.pathname.startsWith(item.to))
                ? "active"
                : ""
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-nav-link">
            <ArrowUpRight size={18} />
            View storefront
          </Link>

          <button className="admin-nav-link" onClick={onLogout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-mobile-menu"
            onClick={() => setNavOpen((value) => !value)}
          >
            <Menu />
          </button>

          <div>
            <span className="admin-muted">Varahaa Boutique & Fancy / ADMIN</span>
            <b>Store management</b>
          </div>

          <div className="admin-user">
            <span>AD</span>
            <div>
              <b>Store Admin</b>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <div className="admin-content">{children}</div>
      </section>
    </div>
  );
}

/* ADMIN OVERVIEW */

function AdminOverview({ products }) {
  const active = products.filter(
    (p) => p.status === "Active"
  ).length;

  const stock = products.reduce(
    (sum, p) => sum + Number(p.stock || 0),
    0
  );

  const low = products.filter(
    (p) => Number(p.stock) <= 5
  ).length;

  const orders = read(ORDER_KEY, []);

  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">YOUR STORE AT A GLANCE</p>
          <h1>Overview</h1>
          <p className="admin-muted">
            Welcome back. Here's what's happening with your store.
          </p>
        </div>

        <Link to="/admin/products" className="admin-primary">
          MANAGE PRODUCTS <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span><Package /> Products</span>
          <b>{products.length}</b>
          <small>{active} active listings</small>
        </div>

        <div className="admin-stat">
          <span><Boxes /> Total inventory</span>
          <b>{stock}</b>
          <small>Units across all products</small>
        </div>

        <div className="admin-stat">
          <span><TrendingUp /> Low stock alerts</span>
          <b>{low}</b>
          <small>Products with 5 or fewer units</small>
        </div>

        <div className="admin-stat">
          <span><IndianRupee /> Catalogue value</span>
          <b>
            {money(
              products.reduce(
                (sum, p) =>
                  sum +
                  Number(p.price || 0) *
                    Number(p.stock || 0),
                0
              )
            )}
          </b>
          <small>Retail value of current stock</small>
        </div>
      </div>

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span><ShoppingCart /> Total orders</span>
          <b>{orders.length}</b>
          <small>Orders placed through storefront</small>
        </div>

        <div className="admin-stat">
          <span><IndianRupee /> Demo revenue</span>
          <b>{money(revenue)}</b>
          <small>Total value of placed demo orders</small>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Recently added products</h2>
            <p className="admin-muted">
              Your latest catalogue items
            </p>
          </div>

          <Link to="/admin/products">
            View all <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {products.slice(-5).reverse().map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img src={p.image} alt="" />
                      <b>{p.name}</b>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td>{money(p.price)}</td>
                  <td>{p.stock}</td>
                  <td>
                    <span
                      className={`admin-status ${p.status.toLowerCase()}`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-note">
        <b>Prototype mode</b>
        <p>
          Product and order data is currently saved in this browser.
          Connect the Spring Boot API and cloud image storage before
          using this admin panel for a live store.
        </p>
      </div>
    </>
  );
}

/* PRODUCT MANAGEMENT */

function ProductsPage({ products, saveProducts , categories }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editor, setEditor] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          `${p.name} ${p.type}`
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [products, category, search]
  );

  function save(item) {
    saveProducts((old) => {
      const exists = old.some((p) => p.id === item.id);

      return exists
        ? old.map((p) => (p.id === item.id ? item : p))
        : [...old, item];
    });

    setEditor(null);
  }

  function remove(id) {
    saveProducts((old) => old.filter((p) => p.id !== id));
    setConfirmId(null);
  }

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">CATALOGUE MANAGEMENT</p>
          <h1>Products</h1>
          <p className="admin-muted">
            Create, update and organise your store catalogue.
          </p>
        </div>

        <button
          className="admin-primary"
          onClick={() => setEditor({})}
        >
          <Plus size={17} /> ADD PRODUCT
        </button>
      </div>

      <div className="admin-panel">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </div>

          <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="All">All categories</option>

  {categories.map((item) => (
    <option key={item.id} value={item.name}>
      {item.name}
    </option>
  ))}
</select>

          <span className="admin-result-count">
            {filtered.length} products
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY / TYPE</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img src={p.image} alt="" />
                      <b>{p.name}</b>
                    </div>
                  </td>

                  <td>
                    {p.category}
                    <small className="admin-cell-sub">
                      {p.type}
                    </small>
                  </td>

                  <td>
                    <b>{money(p.price)}</b>
                    {p.oldPrice > p.price && (
                      <small className="admin-cell-sub">
                        <del>{money(p.oldPrice)}</del>
                      </small>
                    )}
                  </td>

                  <td>
                    <span
                      className={
                        p.stock <= 5 ? "admin-stock-low" : ""
                      }
                    >
                      {p.stock}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`admin-status ${p.status.toLowerCase()}`}
                    >
                      {p.status}
                    </span>
                  </td>

                  <td>
                    <div className="admin-row-actions">
                      <button
                        title="Edit product"
                        onClick={() => setEditor(p)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete product"
                        onClick={() => setConfirmId(p.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!filtered.length && (
            <div className="admin-empty">
              No products match your search.
            </div>
          )}
        </div>
      </div>

      {editor !== null && (
        <ProductEditor
          product={editor.id ? editor : null}
          onSave={save}
          onClose={() => setEditor(null)}
           categories={categories}
        />
      )}

      {confirmId !== null && (
        <div className="admin-modal-backdrop">
          <div className="admin-confirm">
            <h2>Delete this product?</h2>
            <p>
              This item will be removed from the browser catalogue.
            </p>

            <div className="admin-modal-actions">
              <button
                className="admin-secondary"
                onClick={() => setConfirmId(null)}
              >
                CANCEL
              </button>

              <button
                className="admin-danger"
                onClick={() => remove(confirmId)}
              >
                DELETE PRODUCT
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ORDERS MANAGEMENT */

function OrdersPage() {
  const [orders, setOrders] = useState(() =>
    read(ORDER_KEY, [])
  );

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Refresh orders when the admin page is opened,
  // when the browser tab gets focus, or when another
  // tab updates localStorage.
  useEffect(() => {
    const refresh = () => {
      setOrders(read(ORDER_KEY, []));
    };

    refresh();

    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  function updateStatus(id, status) {
    const updated = orders.map((order) =>
      order.id === id
        ? { ...order, status }
        : order
    );

    localStorage.setItem(
      ORDER_KEY,
      JSON.stringify(updated)
    );

    setOrders(updated);

    if (selectedOrder?.id === id) {
      setSelectedOrder((old) => ({
        ...old,
        status,
      }));
    }
  }

  const filtered = orders.filter((order) => {
    const status = order.status || "Pending";

    const matchesStatus =
      filter === "All" || status === filter;

    const customer = order.customer || {};

    const searchText = [
      order.id,
      customer.name,
      customer.email,
      customer.phone,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(
      search.toLowerCase()
    );

    return matchesStatus && matchesSearch;
  });

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const pendingOrders = orders.filter(
    (order) => !order.status || order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const statuses = [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">ORDER MANAGEMENT</p>
          <h1>Orders</h1>
          <p className="admin-muted">
            View customer orders and manage fulfilment status.
          </p>
        </div>

        <button
          className="admin-secondary"
          onClick={() => setOrders(read(ORDER_KEY, []))}
        >
          <RefreshCw size={16} /> REFRESH
        </button>
      </div>

      {/* ORDER SUMMARY */}

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span><ShoppingCart /> Total orders</span>
          <b>{orders.length}</b>
          <small>All placed orders</small>
        </div>

        <div className="admin-stat">
          <span><IndianRupee /> Total revenue</span>
          <b>{money(totalRevenue)}</b>
          <small>Total demo order value</small>
        </div>

        <div className="admin-stat">
          <span><Package /> Pending orders</span>
          <b>{pendingOrders}</b>
          <small>Waiting for confirmation</small>
        </div>

        <div className="admin-stat">
          <span><TrendingUp /> Delivered</span>
          <b>{deliveredOrders}</b>
          <small>Successfully marked delivered</small>
        </div>
      </div>

      {/* ORDER TABLE */}

      <div className="admin-panel">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID, customer, phone..."
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All orders</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <span className="admin-result-count">
            {filtered.length} orders
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>DATE</th>
                <th>ITEMS</th>
                <th>TOTAL</th>
                <th>PAYMENT</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((order) => {
                const customer = order.customer || {};

                const itemCount = (order.items || []).reduce(
                  (sum, item) => sum + Number(item.qty || 0),
                  0
                );

                const status = order.status || "Pending";

                return (
                  <tr key={order.id}>
                    <td>
                      <b>#{order.id}</b>
                    </td>

                    <td>
                      <b>{customer.name || "Customer"}</b>
                      <small className="admin-cell-sub">
                        {customer.phone || "No phone"}
                      </small>
                    </td>

                    <td>{formatDate(order.createdAt)}</td>

                    <td>{itemCount}</td>

                    <td>
                      <b>{money(order.total)}</b>
                    </td>

                    <td>
                      {order.payment || "—"}
                    </td>

                    <td>
                      <span
                        className={`admin-status ${status.toLowerCase()}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td>
                      <div className="admin-row-actions">
                        <button
                          title="View order"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {!filtered.length && (
            <div className="admin-empty">
              {orders.length
                ? "No orders match your search or filter."
                : "No orders yet. Place a demo order through the storefront checkout."}
            </div>
          )}
        </div>
      </div>

      {/* ORDER DETAILS MODAL */}

      {selectedOrder && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedOrder(null);
            }
          }}
        >
          <div className="admin-product-modal">
            <div className="admin-modal-head">
              <div>
                <p className="admin-kicker">ORDER DETAILS</p>
                <h2>#{selectedOrder.id}</h2>
                <p className="admin-muted">
                  Placed on {formatDate(selectedOrder.createdAt)}
                </p>
              </div>

              <button
                className="admin-icon-btn"
                onClick={() => setSelectedOrder(null)}
              >
                <X />
              </button>
            </div>

            <div className="admin-panel" style={{ padding: 16 }}>
              <h3>Customer information</h3>

              <p>
                <b>Name:</b>{" "}
                {selectedOrder.customer?.name || "—"}
              </p>

              <p>
                <b>Email:</b>{" "}
                {selectedOrder.customer?.email || "—"}
              </p>

              <p>
                <b>Phone:</b>{" "}
                {selectedOrder.customer?.phone || "—"}
              </p>

              <p>
                <b>Address:</b>{" "}
                {selectedOrder.customer?.address || "—"}
              </p>

              <p>
                <b>City:</b>{" "}
                {selectedOrder.customer?.city || "—"}
              </p>

              <p>
                <b>State:</b>{" "}
                {selectedOrder.customer?.state || "—"}
              </p>

              <p>
                <b>PIN code:</b>{" "}
                {selectedOrder.customer?.pincode || "—"}
              </p>
            </div>

            <div className="admin-panel" style={{ padding: 16 }}>
              <h3>Ordered products</h3>

              {(selectedOrder.items || []).map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="admin-product-cell"
                  style={{
                    padding: "12px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {item.image && (
                    <img src={item.image} alt={item.name} />
                  )}

                  <div>
                    <b>{item.name}</b>
                    <small className="admin-cell-sub">
                      Size: {item.size || "—"} · Quantity:{" "}
                      {item.qty}
                    </small>
                    <small className="admin-cell-sub">
                      {money(item.price * item.qty)}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-panel" style={{ padding: 16 }}>
              <h3>Payment and order total</h3>

              <p>
                <b>Payment method:</b>{" "}
                {selectedOrder.payment || "—"}
              </p>

              <p>
                <b>Subtotal:</b>{" "}
                {money(selectedOrder.subtotal)}
              </p>

              <p>
                <b>Shipping:</b>{" "}
                {money(selectedOrder.shipping)}
              </p>

              <h2>
                Total: {money(selectedOrder.total)}
              </h2>
            </div>

            <div className="admin-form-grid">
              <label className="admin-field-wide">
                Update order status

                <select
                  value={selectedOrder.status || "Pending"}
                  onChange={(e) =>
                    updateStatus(
                      selectedOrder.id,
                      e.target.value
                    )
                  }
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="admin-modal-actions">
              <button
                className="admin-secondary"
                onClick={() => setSelectedOrder(null)}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


/* CUSTOMER MANAGEMENT */

function CustomersPage() {
  const [orders, setOrders] = useState(() =>
    read(ORDER_KEY, [])
  );

  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    const refresh = () => {
      setOrders(read(ORDER_KEY, []));
    };

    refresh();

    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  // Create unique customer profiles from all orders.
  const customers = useMemo(() => {
    const result = [];

    orders.forEach((order) => {
      const customer = order.customer || {};

      const phone = String(customer.phone || "")
        .replace(/\D/g, "")
        .slice(-10);

      const email = String(customer.email || "")
        .trim()
        .toLowerCase();

      // Match using phone or email.
      let existing = result.find((item) =>
        (phone && item.phoneKey === phone) ||
        (email && item.emailKey === email)
      );

      if (!existing) {
        existing = {
          id: phone || email || String(order.id),
          phoneKey: phone,
          emailKey: email,
          name: customer.name || "Customer",
          phone: customer.phone || "—",
          email: customer.email || "—",
          address: customer.address || "",
          city: customer.city || "",
          state: customer.state || "",
          pincode: customer.pincode || "",
          orders: [],
          totalSpent: 0,
          lastOrder: order.createdAt,
        };

        result.push(existing);
      } else {
        // Fill missing profile information from later orders.
        existing.name =
          customer.name || existing.name;

        existing.phone =
          customer.phone || existing.phone;

        existing.email =
          customer.email || existing.email;

        existing.address =
          customer.address || existing.address;

        existing.city =
          customer.city || existing.city;

        existing.state =
          customer.state || existing.state;

        existing.pincode =
          customer.pincode || existing.pincode;

        existing.phoneKey =
          existing.phoneKey || phone;

        existing.emailKey =
          existing.emailKey || email;

        if (
          new Date(order.createdAt).getTime() >
          new Date(existing.lastOrder).getTime()
        ) {
          existing.lastOrder = order.createdAt;
        }
      }

      existing.orders.push(order);
      existing.totalSpent += Number(order.total || 0);
    });

    return result.sort(
      (a, b) =>
        new Date(b.lastOrder).getTime() -
        new Date(a.lastOrder).getTime()
    );
  }, [orders]);

  const filteredCustomers = customers.filter((customer) => {
    const searchText = [
      customer.name,
      customer.email,
      customer.phone,
      customer.city,
    ]
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.toLowerCase());
  });

  const totalSpent = customers.reduce(
    (sum, customer) => sum + customer.totalSpent,
    0
  );

  const repeatCustomers = customers.filter(
    (customer) => customer.orders.length > 1
  ).length;

  const averageSpent = customers.length
    ? totalSpent / customers.length
    : 0;

  function refreshCustomers() {
    setOrders(read(ORDER_KEY, []));
  }

  return (
    <>
      {/* PAGE HEADER */}

      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">
            CUSTOMER RELATIONSHIPS
          </p>

          <h1>Customers</h1>

          <p className="admin-muted">
            Understand your customers and their purchase history.
          </p>
        </div>

        <button
          className="admin-secondary"
          onClick={refreshCustomers}
        >
          <RefreshCw size={16} /> REFRESH
        </button>
      </div>

      {/* CUSTOMER STATISTICS */}

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span><Users /> Total customers</span>
          <b>{customers.length}</b>
          <small>Unique customer profiles</small>
        </div>

        <div className="admin-stat">
          <span><ShoppingCart /> Total orders</span>
          <b>{orders.length}</b>
          <small>Orders from all customers</small>
        </div>

        <div className="admin-stat">
          <span><IndianRupee /> Total sales</span>
          <b>{money(totalSpent)}</b>
          <small>Combined customer purchases</small>
        </div>

        <div className="admin-stat">
          <span><TrendingUp /> Repeat customers</span>
          <b>{repeatCustomers}</b>
          <small>Customers with multiple orders</small>
        </div>
      </div>

      {/* CUSTOMER TABLE */}

      <div className="admin-panel">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone or city..."
            />
          </div>

          <span className="admin-result-count">
            {filteredCustomers.length} customers
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>CONTACT</th>
                <th>LOCATION</th>
                <th>ORDERS</th>
                <th>TOTAL SPENT</th>
                <th>LAST ORDER</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div>
                      <b>{customer.name}</b>

                      <small className="admin-cell-sub">
                        Customer
                      </small>
                    </div>
                  </td>

                  <td>
                    <div>
                      {customer.email !== "—" && (
                        <div>{customer.email}</div>
                      )}

                      <small className="admin-cell-sub">
                        {customer.phone}
                      </small>
                    </div>
                  </td>

                  <td>
                    {customer.city || "—"}
                  </td>

                  <td>
                    <b>{customer.orders.length}</b>
                  </td>

                  <td>
                    <b>{money(customer.totalSpent)}</b>
                  </td>

                  <td>
                    {formatDate(customer.lastOrder)}
                  </td>

                  <td>
                    <div className="admin-row-actions">
                      <button
                        title="View customer"
                        onClick={() =>
                          setSelectedCustomer(customer)
                        }
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!filteredCustomers.length && (
            <div className="admin-empty">
              {customers.length
                ? "No customers match your search."
                : "No customers yet. Place an order through the storefront checkout to see customer profiles here."}
            </div>
          )}
        </div>
      </div>

      {/* CUSTOMER DETAILS MODAL */}

      {selectedCustomer && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedCustomer(null);
            }
          }}
        >
          <div className="admin-product-modal">
            <div className="admin-modal-head">
              <div>
                <p className="admin-kicker">
                  CUSTOMER PROFILE
                </p>

                <h2>{selectedCustomer.name}</h2>

                <p className="admin-muted">
                  Customer order history and information
                </p>
              </div>

              <button
                className="admin-icon-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                <X />
              </button>
            </div>

            {/* CUSTOMER INFORMATION */}

            <div
              className="admin-panel"
              style={{ padding: 16 }}
            >
              <h3>Contact information</h3>

              <p>
                <b>Name:</b> {selectedCustomer.name}
              </p>

              <p>
                <b>Email:</b> {selectedCustomer.email}
              </p>

              <p>
                <b>Phone:</b> {selectedCustomer.phone}
              </p>

              <p>
                <b>Address:</b>{" "}
                {selectedCustomer.address || "—"}
              </p>

              <p>
                <b>City:</b> {selectedCustomer.city || "—"}
              </p>

              <p>
                <b>State:</b> {selectedCustomer.state || "—"}
              </p>

              <p>
                <b>PIN code:</b>{" "}
                {selectedCustomer.pincode || "—"}
              </p>
            </div>

            {/* CUSTOMER PURCHASE SUMMARY */}

            <div className="admin-stat-grid">
              <div className="admin-stat">
                <span><ShoppingCart /> Orders</span>
                <b>{selectedCustomer.orders.length}</b>
              </div>

              <div className="admin-stat">
                <span><IndianRupee /> Total spent</span>
                <b>{money(selectedCustomer.totalSpent)}</b>
              </div>
            </div>

            {/* CUSTOMER ORDER HISTORY */}

            <div
              className="admin-panel"
              style={{ padding: 16 }}
            >
              <h3>Order history</h3>

              {selectedCustomer.orders
                .slice()
                .sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                )
                .map((order) => (
                  <div
                    key={order.id}
                    style={{
                      padding: "14px 0",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <b>#{order.id}</b>

                      <b>{money(order.total)}</b>
                    </div>

                    <small className="admin-cell-sub">
                      {formatDate(order.createdAt)}
                    </small>

                    <p>
                      {(order.items || [])
                        .map(
                          (item) =>
                            `${item.name} × ${item.qty || 1}`
                        )
                        .join(", ") || "No product details"}
                    </p>

                    <span
                      className={`admin-status ${(order.status || "Pending").toLowerCase()}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>
                ))}
            </div>

            <div className="admin-modal-actions">
              <button
                className="admin-secondary"
                onClick={() => setSelectedCustomer(null)}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


/* CATEGORY MANAGEMENT */

function CategoriesPage({
  categories,
  saveCategories,
  products,
  saveProducts,
}) {
  const [search, setSearch] = useState("");
  const [editor, setEditor] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [error, setError] = useState("");

  const filtered = categories.filter((category) =>
    `${category.name} ${category.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const totalAssignedProducts = products.length;

  function saveCategory(e) {
    e.preventDefault();

    const name = editor.name.trim();

    if (!name) {
      setError("Please enter a category name.");
      return;
    }

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.id !== editor.id
    );

    if (duplicate) {
      setError("This category already exists.");
      return;
    }

    if (editor.id) {
      const oldCategory = categories.find(
        (category) => category.id === editor.id
      );

      // Keep existing products connected when a category is renamed.
      if (
        oldCategory &&
        oldCategory.name !== name
      ) {
        saveProducts((old) =>
          old.map((product) =>
            product.category === oldCategory.name
              ? { ...product, category: name }
              : product
          )
        );
      }

      saveCategories((old) =>
        old.map((category) =>
          category.id === editor.id
            ? { ...category, ...editor, name }
            : category
        )
      );
    } else {
      saveCategories((old) => [
        ...old,
        {
          ...editor,
          id: Date.now(),
          name,
        },
      ]);
    }

    setEditor(null);
    setError("");
  }

  function deleteCategory(id) {
    const category = categories.find(
      (item) => item.id === id
    );

    if (!category) return;

    const assignedProducts = products.filter(
      (product) => product.category === category.name
    );

    if (assignedProducts.length > 0) {
      setError(
        `Cannot delete "${category.name}". ${assignedProducts.length} product(s) are assigned to it. Move those products to another category first.`
      );
      setConfirmId(null);
      return;
    }

    saveCategories((old) =>
      old.filter((item) => item.id !== id)
    );

    setConfirmId(null);
    setError("");
  }

  function toggleStatus(category) {
    saveCategories((old) =>
      old.map((item) =>
        item.id === category.id
          ? {
              ...item,
              status:
                item.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : item
      )
    );
  }

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">CATALOGUE ORGANISATION</p>
          <h1>Categories</h1>
          <p className="admin-muted">
            Create and organise the categories used in your store.
          </p>
        </div>

        <button
          className="admin-primary"
          onClick={() => {
            setError("");
            setEditor({
              name: "",
              description: "",
              status: "Active",
            });
          }}
        >
          <Plus size={17} /> ADD CATEGORY
        </button>
      </div>

      {/* CATEGORY SUMMARY */}

      <div className="admin-stat-grid">
        <div className="admin-stat">
          <span><Tags /> Total categories</span>
          <b>{categories.length}</b>
          <small>All store categories</small>
        </div>

        <div className="admin-stat">
          <span><TrendingUp /> Active categories</span>
          <b>{activeCount}</b>
          <small>Currently active</small>
        </div>

        <div className="admin-stat">
          <span><Package /> Total products</span>
          <b>{totalAssignedProducts}</b>
          <small>Products in catalogue</small>
        </div>
      </div>

      {error && (
        <div className="admin-note">
          <b>Notice</b>
          <p>{error}</p>
          <button
            className="admin-secondary"
            onClick={() => setError("")}
          >
            DISMISS
          </button>
        </div>
      )}

      {/* CATEGORY TABLE */}

      <div className="admin-panel">
        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
            />
          </div>

          <span className="admin-result-count">
            {filtered.length} categories
          </span>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>CATEGORY</th>
                <th>DESCRIPTION</th>
                <th>PRODUCTS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((category) => {
                const productCount = products.filter(
                  (product) =>
                    product.category === category.name
                ).length;

                return (
                  <tr key={category.id}>
                    <td>
                      <b>{category.name}</b>
                    </td>

                    <td>
                      {category.description || "—"}
                    </td>

                    <td>
                      <b>{productCount}</b>
                    </td>

                    <td>
                      <span
                        className={`admin-status ${
                          category.status.toLowerCase()
                        }`}
                      >
                        {category.status}
                      </span>
                    </td>

                    <td>
                      <div className="admin-row-actions">
                        <button
                          title="Edit category"
                          onClick={() => {
                            setError("");
                            setEditor({ ...category });
                          }}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title={
                            category.status === "Active"
                              ? "Deactivate category"
                              : "Activate category"
                          }
                          onClick={() => toggleStatus(category)}
                        >
                          <RefreshCw size={16} />
                        </button>

                        <button
                          title="Delete category"
                          onClick={() => {
                            setError("");
                            setConfirmId(category.id);
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {!filtered.length && (
            <div className="admin-empty">
              No categories found.
            </div>
          )}
        </div>
      </div>

      {/* ADD / EDIT CATEGORY MODAL */}

      {editor && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setEditor(null);
              setError("");
            }
          }}
        >
          <form
            className="admin-product-modal"
            onSubmit={saveCategory}
          >
            <div className="admin-modal-head">
              <div>
                <p className="admin-kicker">CATEGORY SETTINGS</p>
                <h2>
                  {editor.id
                    ? "Edit category"
                    : "Add new category"}
                </h2>
              </div>

              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => {
                  setEditor(null);
                  setError("");
                }}
              >
                <X />
              </button>
            </div>

            <div className="admin-form-grid">
              <label className="admin-field-wide">
                Category name
                <input
                  value={editor.name}
                  onChange={(e) =>
                    setEditor((old) => ({
                      ...old,
                      name: e.target.value,
                    }))
                  }
                  placeholder="e.g. Footwear"
                  required
                />
              </label>

              <label className="admin-field-wide">
                Description
                <textarea
                  rows="3"
                  value={editor.description || ""}
                  onChange={(e) =>
                    setEditor((old) => ({
                      ...old,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe this category..."
                />
              </label>

              <label className="admin-field-wide">
                Status
                <select
                  value={editor.status}
                  onChange={(e) =>
                    setEditor((old) => ({
                      ...old,
                      status: e.target.value,
                    }))
                  }
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </label>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-secondary"
                onClick={() => {
                  setEditor(null);
                  setError("");
                }}
              >
                CANCEL
              </button>

              <button className="admin-primary">
                {editor.id
                  ? "SAVE CHANGES"
                  : "CREATE CATEGORY"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION */}

      {confirmId !== null && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setConfirmId(null);
            }
          }}
        >
          <div className="admin-confirm">
            <h2>Delete category?</h2>

            <p>
              This category can only be deleted when no products
              are assigned to it.
            </p>

            <div className="admin-modal-actions">
              <button
                className="admin-secondary"
                onClick={() => setConfirmId(null)}
              >
                CANCEL
              </button>

              <button
                className="admin-danger"
                onClick={() => deleteCategory(confirmId)}
              >
                DELETE CATEGORY
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


/* PLACEHOLDER PAGES */

function PlaceholderPage({ title, description }) {
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">STORE MANAGEMENT</p>
          <h1>{title}</h1>
          <p className="admin-muted">{description}</p>
        </div>
      </div>

      <div className="admin-panel admin-coming">
        <Settings size={30} />
        <h2>{title} management is next</h2>
        <p>
          This section is reserved in the admin navigation.
          We will implement it in the next frontend milestone.
        </p>
      </div>
    </>
  );
}

/* ADMIN SETTINGS PAGE */

const SETTINGS_STORAGE_KEY = "Varahaa Boutique & Fancy_store_settings_v1";

const defaultStoreSettings = {
  storeName: "Varahaa Boutique & Fancy",
  storeEmail: "support@Varahaa Boutique & Fancy.in",
  phone: "",
  address: "",
  description: "Discover timeless fashion with Varahaa Boutique & Fancy.",
  currency: "INR",
  taxRate: "0",
  freeShippingLimit: "999",
  defaultOrderStatus: "Pending",
  logoUrl: "",
  instagram: "",
  facebook: "",
  website: "",
};

function SettingsPage() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      return saved
        ? { ...defaultStoreSettings, ...JSON.parse(saved) }
        : defaultStoreSettings;
    } catch {
      return defaultStoreSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSavedMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(settings)
      );

      setSavedMessage("Settings saved successfully!");
    } catch {
      setSavedMessage("Unable to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to default?"
    );

    if (!confirmed) return;

    setSettings({ ...defaultStoreSettings });
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
    setSavedMessage("Settings have been reset.");
  };

  return (
    <div className="admin-settings-page">
      <div className="admin-page-heading">
        <div>
          <h1>Store Settings</h1>
          <p>Manage your Varahaa Boutique & Fancy store information and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        {/* GENERAL INFORMATION */}
        <section className="settings-section">
          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <Settings size={20} />
            </div>

            <div>
              <h2>General Information</h2>
              <p>Basic details about your online store.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Store Name</label>
              <input
                name="storeName"
                value={settings.storeName}
                onChange={handleChange}
                placeholder="Enter store name"
                required
              />
            </div>

            <div className="settings-field">
              <label>Store Email</label>
              <input
                type="email"
                name="storeEmail"
                value={settings.storeEmail}
                onChange={handleChange}
                placeholder="support@example.com"
              />
            </div>

            <div className="settings-field">
              <label>Contact Number</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                placeholder="Enter contact number"
              />
            </div>

            <div className="settings-field">
              <label>Store Logo URL</label>
              <input
                type="url"
                name="logoUrl"
                value={settings.logoUrl}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
              />
            </div>

            <div className="settings-field settings-full-width">
              <label>Store Address</label>
              <textarea
                name="address"
                value={settings.address}
                onChange={handleChange}
                placeholder="Enter your store address"
                rows="3"
              />
            </div>

            <div className="settings-field settings-full-width">
              <label>Store Description</label>
              <textarea
                name="description"
                value={settings.description}
                onChange={handleChange}
                placeholder="Write a short description about your store"
                rows="3"
              />
            </div>
          </div>
        </section>

        {/* STORE PREFERENCES */}
        <section className="settings-section">
          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <IndianRupee size={20} />
            </div>

            <div>
              <h2>Store Preferences</h2>
              <p>Configure pricing, tax and shipping preferences.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Currency</label>
              <select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Tax Rate (%)</label>
              <input
                type="number"
                name="taxRate"
                min="0"
                max="100"
                step="0.01"
                value={settings.taxRate}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Free Shipping Above (₹)</label>
              <input
                type="number"
                name="freeShippingLimit"
                min="0"
                value={settings.freeShippingLimit}
                onChange={handleChange}
              />
            </div>

            <div className="settings-field">
              <label>Default Order Status</label>
              <select
                name="defaultOrderStatus"
                value={settings.defaultOrderStatus}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing</option>
              </select>
            </div>
          </div>
        </section>

        {/* SOCIAL MEDIA */}
        <section className="settings-section">
          <div className="settings-section-heading">
            <div className="settings-section-icon">
              <Users size={20} />
            </div>

            <div>
              <h2>Social Media & Website</h2>
              <p>Connect your store's online presence.</p>
            </div>
          </div>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Instagram URL</label>
              <input
                type="url"
                name="instagram"
                value={settings.instagram}
                onChange={handleChange}
                placeholder="https://instagram.com/yourstore"
              />
            </div>

            <div className="settings-field">
              <label>Facebook URL</label>
              <input
                type="url"
                name="facebook"
                value={settings.facebook}
                onChange={handleChange}
                placeholder="https://facebook.com/yourstore"
              />
            </div>

            <div className="settings-field settings-full-width">
              <label>Website URL</label>
              <input
                type="url"
                name="website"
                value={settings.website}
                onChange={handleChange}
                placeholder="https://yourstore.com"
              />
            </div>
          </div>
        </section>

        {/* ACTIONS */}
        <div className="settings-actions">
          <button
            type="button"
            className="settings-reset-button"
            onClick={handleReset}
          >
            Reset Defaults
          </button>

          <div className="settings-save-area">
            {savedMessage && (
              <span
                className={
                  savedMessage.includes("successfully") ||
                  savedMessage.includes("reset")
                    ? "settings-success"
                    : "settings-error"
                }
              >
                {savedMessage}
              </span>
            )}

            <button type="submit" className="settings-save-button">
              Save Settings
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}


/* MAIN ADMIN COMPONENT */

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(
    () => sessionStorage.getItem("Varahaa Boutique & Fancy_admin_session") === "active"
  );

  const [products, setProducts] = useState(
    () => read(STORAGE_KEY, seedProducts)
  );

  const [categories, setCategories] = useState(
    () => read(CATEGORY_KEY, seedCategories)
  );

  // Save products whenever the product list changes.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(products)
    );

    window.dispatchEvent(
      new Event("Varahaa Boutique & Fancy-products-updated")
    );
  }, [products]);

  // Save categories whenever the category list changes.
  // This must be a separate useEffect.
  useEffect(() => {
    localStorage.setItem(
      CATEGORY_KEY,
      JSON.stringify(categories)
    );
  }, [categories]);

  const saveProducts = (updater) => {
    setProducts(updater);
  };

  function login() {
    sessionStorage.setItem("Varahaa Boutique & Fancy_admin_session", "active");
    setLoggedIn(true);
  }

  function logout() {
    sessionStorage.removeItem("Varahaa Boutique & Fancy_admin_session");
    setLoggedIn(false);
  }

  if (!loggedIn) {
    return <AdminLogin onLogin={login} />;
  }

  return (
    <AdminShell onLogout={logout}>
      <Routes>
        <Route
          index
          element={
            <AdminOverview products={products} />
          }
        />

        <Route
          path="products"
          element={
            <ProductsPage
              products={products}
              saveProducts={saveProducts}
              categories={categories}
            />
          }
        />

        <Route
          path="orders"
          element={<OrdersPage />}
        />

        <Route
          path="customers"
          element={<CustomersPage />}
        />

        <Route
          path="categories"
          element={
            <CategoriesPage
              categories={categories}
              saveCategories={setCategories}
              products={products}
              saveProducts={setProducts}
            />
          }
        />

        <Route
          path="settings"
          element={<SettingsPage />}
        />

        <Route
          path="homepage"
          element={<HomepageCMS />}
        />
        <Route
          path="promotions"
          element={<PromotionsPage />}
        />
        <Route
          path="website-pages"
          element={<WebsitePages />}
        />
        <Route
          path="navigation-footer"
          element={<NavigationFooter />}
        />
        <Route
          path="inventory"
          element={<InventoryPage products={products} saveProducts={saveProducts} />}
        />
        <Route path="reviews" element={<ReviewManagement />} />
        <Route path="reports" element={<ReportsAnalytics />} />
      </Routes>
    </AdminShell>
  );
}
