import { useMemo, useState } from "react";
import { AlertTriangle, Boxes, History, Plus, RefreshCw, Search, SlidersHorizontal } from "lucide-react";
import "./InventoryPage.css";

const HISTORY_KEY = "Varahaa Boutique & Fancy_inventory_history_v1";
const SETTINGS_KEY = "Varahaa Boutique & Fancy_inventory_settings_v1";
const readJson = (key, fallback) => { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
const makeSku = (product) => `AUR-${String(product.category || "GEN").replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase() || "GEN"}-${String(product.id).padStart(4, "0")}`;

export default function InventoryPage({ products, saveProducts }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [threshold, setThreshold] = useState(() => Number(readJson(SETTINGS_KEY, { threshold: 5 }).threshold) || 5);
  const [showHistory, setShowHistory] = useState(false);
  const [adjusting, setAdjusting] = useState(null);
  const [mode, setMode] = useState("add");
  const [quantity, setQuantity] = useState("1");
  const [reason, setReason] = useState("New stock received");
  const [sku, setSku] = useState("");
  const [hideWhenOutOfStock, setHideWhenOutOfStock] = useState(false);
  const [history, setHistory] = useState(() => readJson(HISTORY_KEY, []));
  const [message, setMessage] = useState("");

  const lowCount = products.filter(p => Number(p.stock || 0) > 0 && Number(p.stock || 0) <= threshold).length;
  const outCount = products.filter(p => Number(p.stock || 0) <= 0).length;
  const totalUnits = products.reduce((sum, p) => sum + Math.max(0, Number(p.stock || 0)), 0);
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
  const filtered = useMemo(() => products.filter(p => {
    const matches = `${p.name || ""} ${p.category || ""} ${p.sku || ""}`.toLowerCase().includes(query.toLowerCase());
    const stock = Number(p.stock || 0);
    return matches && (category === "all" || p.category === category) && (status === "all" || (status === "low" ? stock > 0 && stock <= threshold : status === "out" ? stock <= 0 : stock > threshold));
  }), [products, query, category, status, threshold]);

  const persistHistory = (next) => { setHistory(next); localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); };
  const saveThreshold = (value) => { const next = Math.max(0, Number(value) || 0); setThreshold(next); localStorage.setItem(SETTINGS_KEY, JSON.stringify({ threshold: next })); };
  const openAdjust = (product) => { setAdjusting(product); setMode("add"); setQuantity("1"); setReason("New stock received"); setSku(product.sku || makeSku(product)); setHideWhenOutOfStock(Boolean(product.hideWhenOutOfStock)); };
  const applyAdjustment = (event) => {
    event.preventDefault();
    const amount = Math.floor(Number(quantity));
    if (!adjusting || !Number.isFinite(amount) || amount < 0 || (mode !== "set" && amount === 0)) { setMessage("Enter a valid stock quantity."); return; }
    const before = Math.max(0, Number(adjusting.stock || 0));
    const after = mode === "set" ? amount : mode === "add" ? before + amount : Math.max(0, before - amount);
    saveProducts(old => old.map(p => p.id === adjusting.id ? { ...p, stock: after, sku: sku.trim() || makeSku(p), hideWhenOutOfStock } : p));
    const entry = { id: `INV-${Date.now()}`, productId: adjusting.id, productName: adjusting.name, sku: sku.trim() || makeSku(adjusting), action: mode, before, change: after - before, after, reason: reason.trim() || "Manual adjustment", date: new Date().toISOString() };
    persistHistory([entry, ...history].slice(0, 300));
    setAdjusting(null); setMessage(`Stock updated for ${adjusting.name}.`);
  };

  return <div className="admin-page inventory-page">
    <div className="admin-page-heading"><div><span className="admin-muted">PRODUCT OPERATIONS</span><h1>Advanced Inventory</h1><p>Track stock, record adjustments and monitor low-stock products.</p></div><button className="admin-secondary" onClick={() => setShowHistory(v => !v)}><History size={16}/>{showHistory ? "Hide" : "View"} stock history</button></div>
    {message && <div className="inventory-message">{message}<button onClick={() => setMessage("")}>Dismiss</button></div>}
    <div className="admin-stat-grid inventory-stats">
      <div className="admin-stat"><span><Boxes/> Total stock units</span><b>{totalUnits.toLocaleString("en-IN")}</b><small>Across {products.length} products</small></div>
      <div className="admin-stat"><span><AlertTriangle/> Low-stock products</span><b>{lowCount}</b><small>At or below {threshold} units</small></div>
      <div className="admin-stat"><span><PackageIcon/> Out of stock</span><b>{outCount}</b><small>Products with zero units</small></div>
      <div className="admin-stat inventory-threshold"><span><SlidersHorizontal/> Low-stock alert threshold</span><input aria-label="Low stock threshold" type="number" min="0" value={threshold} onChange={e => saveThreshold(e.target.value)}/><small>Alert when quantity is at or below this number</small></div>
    </div>
    <section className="admin-panel"><div className="admin-toolbar"><label className="admin-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search product, category or SKU"/></label><select value={category} onChange={e => setCategory(e.target.value)}><option value="all">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select><select value={status} onChange={e => setStatus(e.target.value)}><option value="all">All stock statuses</option><option value="low">Low stock</option><option value="out">Out of stock</option><option value="healthy">Healthy stock</option></select><span className="admin-result-count">{filtered.length} products</span></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>AVAILABLE STOCK</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{filtered.map(p => { const stock = Number(p.stock || 0); const label = stock <= 0 ? "Out of stock" : stock <= threshold ? "Low stock" : "In stock"; return <tr key={p.id}><td><div className="admin-product-cell">{p.image && <img src={p.image} alt=""/>}<div><b>{p.name}</b><span className="admin-cell-sub">ID: {p.id}</span></div></div></td><td>{p.sku || makeSku(p)}</td><td>{p.category || "—"}</td><td><strong className={stock <= threshold ? "admin-stock-low" : ""}>{stock}</strong></td><td><span className={`admin-status ${stock <= 0 ? "draft" : stock <= threshold ? "inventory-low" : "active"}`}>{label}</span></td><td><button className="admin-secondary inventory-adjust-btn" onClick={() => openAdjust(p)}><RefreshCw size={14}/> Adjust stock</button></td></tr>; })}</tbody></table>{filtered.length === 0 && <div className="admin-empty">No products match these filters.</div>}</div>
    </section>
    {showHistory && <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Stock adjustment history</h2><p>Recent inventory changes recorded in this browser.</p></div><button className="admin-secondary" onClick={() => { if (window.confirm("Clear all inventory history?")) persistHistory([]); }}>Clear history</button></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>DATE</th><th>PRODUCT</th><th>SKU</th><th>CHANGE</th><th>BEFORE</th><th>AFTER</th><th>REASON</th></tr></thead><tbody>{history.map(h => <tr key={h.id}><td>{new Date(h.date).toLocaleString()}</td><td>{h.productName}</td><td>{h.sku}</td><td className={h.change < 0 ? "admin-stock-low" : ""}>{h.change > 0 ? `+${h.change}` : h.change}</td><td>{h.before}</td><td>{h.after}</td><td>{h.reason}</td></tr>)}</tbody></table>{history.length === 0 && <div className="admin-empty">No stock adjustments recorded yet.</div>}</div></section>}
    {adjusting && <div className="admin-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setAdjusting(null); }}><form className="admin-product-modal" onSubmit={applyAdjustment}><div className="admin-modal-head"><div><span className="admin-kicker">INVENTORY CONTROL</span><h2>Adjust stock</h2><p className="admin-muted">{adjusting.name} · Current stock: {adjusting.stock || 0}</p></div><button type="button" className="admin-icon-btn" onClick={() => setAdjusting(null)}>×</button></div><div className="admin-form-grid"><label>SKU<input value={sku} onChange={e => setSku(e.target.value)} placeholder="Product SKU"/></label><label>Adjustment type<select value={mode} onChange={e => setMode(e.target.value)}><option value="add">Add stock</option><option value="remove">Remove stock</option><option value="set">Set exact quantity</option></select></label><label>Quantity<input type="number" min="0" step="1" required value={quantity} onChange={e => setQuantity(e.target.value)}/></label><label>Reason<input value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason for adjustment"/></label><label className="inventory-checkbox"><input type="checkbox" checked={hideWhenOutOfStock} onChange={e => setHideWhenOutOfStock(e.target.checked)}/> Hide this product from the storefront when stock reaches zero</label></div><div className="admin-modal-actions"><button type="button" className="admin-secondary" onClick={() => setAdjusting(null)}>Cancel</button><button type="submit" className="admin-primary"><Plus size={15}/> Save adjustment</button></div></form></div>}
  </div>;
}

function PackageIcon() { return <Boxes/>; }
