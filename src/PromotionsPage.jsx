import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search, TicketPercent, X, Copy, RefreshCw } from "lucide-react";
import "./PromotionsPage.css";

const COUPON_KEY = "Varahaa Boutique & Fancy_promotions_v1";
const PRODUCT_KEY = "Varahaa Boutique & Fancy_admin_products_v1";
const CATEGORY_KEY = "Varahaa Boutique & Fancy_admin_categories_v1";
const read = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
};
const emptyForm = {
  code: "", name: "", discountType: "percentage", discountValue: "10", minOrder: "0",
  startsAt: "", expiresAt: "", usageLimit: "", perCustomerLimit: "1",
  scope: "all", category: "", productIds: [], enabled: true,
};
const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const toLocalInput = (value) => value ? new Date(value).toISOString().slice(0, 16) : "";

function couponState(coupon) {
  const now = Date.now();
  if (!coupon.enabled) return "Disabled";
  if (coupon.startsAt && new Date(coupon.startsAt).getTime() > now) return "Scheduled";
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < now) return "Expired";
  if (coupon.usageLimit && Number(coupon.usedCount || 0) >= Number(coupon.usageLimit)) return "Limit reached";
  return "Active";
}

export default function PromotionsPage() {
  const [coupons, setCoupons] = useState(() => read(COUPON_KEY, []));
  const [products, setProducts] = useState(() => read(PRODUCT_KEY, []));
  const [categories, setCategories] = useState(() => read(CATEGORY_KEY, []));
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => { localStorage.setItem(COUPON_KEY, JSON.stringify(coupons)); window.dispatchEvent(new Event("Varahaa Boutique & Fancy-promotions-updated")); }, [coupons]);

  const filtered = useMemo(() => coupons.filter(c => `${c.code} ${c.name}`.toLowerCase().includes(search.toLowerCase())), [coupons, search]);
  const activeCount = coupons.filter(c => couponState(c) === "Active").length;
  const usedCount = coupons.reduce((sum, c) => sum + Number(c.usedCount || 0), 0);

  function openNew() { setProducts(read(PRODUCT_KEY, [])); setCategories(read(CATEGORY_KEY, [])); setEditingId(null); setForm({ ...emptyForm }); setError(""); setShowForm(true); }
  function openEdit(coupon) { setEditingId(coupon.id); setForm({ ...emptyForm, ...coupon, startsAt: toLocalInput(coupon.startsAt), expiresAt: toLocalInput(coupon.expiresAt), productIds: coupon.productIds || [] }); setError(""); setShowForm(true); }
  function update(key, value) { setForm(old => ({ ...old, [key]: value })); }
  function save(e) {
    e.preventDefault();
    const code = form.code.trim().toUpperCase().replace(/\s+/g, "");
    if (!/^[A-Z0-9_-]{3,24}$/.test(code)) return setError("Use 3–24 letters, numbers, hyphens or underscores for the code.");
    if (!form.name.trim()) return setError("Enter a promotion name.");
    if (Number(form.discountValue) <= 0) return setError("Discount value must be greater than zero.");
    if (form.discountType === "percentage" && Number(form.discountValue) > 100) return setError("Percentage discount cannot exceed 100%.");
    if (Number(form.minOrder) < 0 || Number(form.usageLimit) < 0 || Number(form.perCustomerLimit) < 1) return setError("Check the minimum order and usage limits.");
    if (form.startsAt && form.expiresAt && new Date(form.expiresAt) <= new Date(form.startsAt)) return setError("Expiry must be later than the start date.");
    if (coupons.some(c => c.code.toUpperCase() === code && c.id !== editingId)) return setError("A coupon with this code already exists.");
    const record = { ...form, id: editingId || `CP${Date.now()}`, code, name: form.name.trim(), discountValue: Number(form.discountValue), minOrder: Number(form.minOrder || 0), usageLimit: form.usageLimit === "" ? "" : Number(form.usageLimit), perCustomerLimit: Number(form.perCustomerLimit || 1), startsAt: form.startsAt ? new Date(form.startsAt).toISOString() : "", expiresAt: form.expiresAt ? new Date(form.expiresAt).toISOString() : "", usedCount: editingId ? (coupons.find(c => c.id === editingId)?.usedCount || 0) : 0 };
    setCoupons(old => editingId ? old.map(c => c.id === editingId ? record : c) : [record, ...old]);
    setShowForm(false); setSaved(`${code} saved successfully.`); window.setTimeout(() => setSaved(""), 2600);
  }
  function remove(coupon) { if (window.confirm(`Delete coupon ${coupon.code}?`)) setCoupons(old => old.filter(c => c.id !== coupon.id)); }
  function toggle(coupon) { setCoupons(old => old.map(c => c.id === coupon.id ? { ...c, enabled: !c.enabled } : c)); }
  function duplicate(coupon) { const copy = { ...coupon, id: `CP${Date.now()}`, code: `${coupon.code.slice(0, 15)}-COPY-${Date.now().toString().slice(-4)}`, name: `${coupon.name} copy`, usedCount: 0, enabled: false }; setCoupons(old => [copy, ...old]); }

  return <div className="admin-promotions-page">
    <div className="admin-page-heading"><div><span className="admin-kicker">SALES & MARKETING</span><h1>Promotions & Coupons</h1><p>Create discount codes and control where customers can use them.</p></div><button className="admin-primary" onClick={openNew}><Plus size={16}/> CREATE COUPON</button></div>
    {saved && <div className="promo-success">{saved}</div>}
    <div className="promo-stats"><div><span>Total coupons</span><b>{coupons.length}</b></div><div><span>Currently active</span><b>{activeCount}</b></div><div><span>Total redemptions</span><b>{usedCount}</b></div></div>
    <div className="admin-panel"><div className="admin-toolbar"><label className="admin-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search coupon code or name"/></label><span className="admin-result-count">{filtered.length} promotions</span><button className="admin-icon-btn" title="Refresh" onClick={() => setCoupons(read(COUPON_KEY, []))}><RefreshCw size={15}/></button></div>
      <div className="admin-table-wrap"><table className="admin-table promo-table"><thead><tr><th>COUPON</th><th>DISCOUNT</th><th>MIN. ORDER</th><th>USAGE</th><th>VALIDITY</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>
        {filtered.map(c => { const state = couponState(c); return <tr key={c.id}><td><b className="promo-code">{c.code}</b><span className="admin-cell-sub">{c.name}</span></td><td>{c.discountType === "percentage" ? `${c.discountValue}% off` : `${money(c.discountValue)} off`}</td><td>{money(c.minOrder)}</td><td>{c.usedCount || 0}{c.usageLimit ? ` / ${c.usageLimit}` : " / ∞"}</td><td><span>{c.startsAt ? new Date(c.startsAt).toLocaleDateString("en-IN") : "Immediately"}</span><span className="admin-cell-sub">to {c.expiresAt ? new Date(c.expiresAt).toLocaleDateString("en-IN") : "No expiry"}</span></td><td><span className={`promo-status ${state.toLowerCase().replaceAll(" ", "-")}`}>{state}</span></td><td><div className="admin-row-actions"><button title="Edit" onClick={() => openEdit(c)}><Pencil size={14}/></button><button title={c.enabled ? "Disable" : "Enable"} onClick={() => toggle(c)}>{c.enabled ? <X size={14}/> : <TicketPercent size={14}/>}</button><button title="Duplicate" onClick={() => duplicate(c)}><Copy size={14}/></button><button title="Delete" onClick={() => remove(c)}><Trash2 size={14}/></button></div></td></tr>; })}
        {!filtered.length && <tr><td colSpan="7" className="admin-empty">No coupons found. Create your first promotion.</td></tr>}
      </tbody></table></div>
    </div>
    <div className="admin-note"><b>How coupon validation works</b><p>Only enabled coupons within their validity dates can be applied. Minimum order, product/category eligibility, overall usage limit and per-customer usage are checked at checkout. This frontend demo stores coupon data in this browser; backend validation will replace it later.</p></div>
    {showForm && <div className="admin-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}><form className="admin-product-modal promo-modal" onSubmit={save}><div className="admin-modal-head"><div><span className="admin-kicker">PROMOTION SETUP</span><h2>{editingId ? "Edit coupon" : "Create coupon"}</h2></div><button type="button" className="admin-icon-btn" onClick={() => setShowForm(false)}><X size={18}/></button></div>
      <div className="admin-form-grid">
        <label>COUPON CODE<input value={form.code} onChange={e => update("code", e.target.value.toUpperCase())} placeholder="WELCOME10" maxLength={24} required/></label>
        <label>PROMOTION NAME<input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Welcome offer" required/></label>
        <label>DISCOUNT TYPE<select value={form.discountType} onChange={e => update("discountType", e.target.value)}><option value="percentage">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option></select></label>
        <label>DISCOUNT VALUE<input type="number" min="0.01" step="0.01" value={form.discountValue} onChange={e => update("discountValue", e.target.value)} required/></label>
        <label>MINIMUM ORDER (₹)<input type="number" min="0" value={form.minOrder} onChange={e => update("minOrder", e.target.value)}/></label>
        <label>OVERALL USAGE LIMIT<input type="number" min="1" value={form.usageLimit} onChange={e => update("usageLimit", e.target.value)} placeholder="Unlimited"/></label>
        <label>PER CUSTOMER LIMIT<input type="number" min="1" value={form.perCustomerLimit} onChange={e => update("perCustomerLimit", e.target.value)}/></label>
        <label>START DATE & TIME<input type="datetime-local" value={form.startsAt} onChange={e => update("startsAt", e.target.value)}/></label>
        <label>EXPIRY DATE & TIME<input type="datetime-local" value={form.expiresAt} onChange={e => update("expiresAt", e.target.value)}/></label>
        <label>APPLIES TO<select value={form.scope} onChange={e => update("scope", e.target.value)}><option value="all">All products</option><option value="category">Selected category</option><option value="products">Selected products</option></select></label>
        {form.scope === "category" && <label>CATEGORY<select value={form.category} onChange={e => update("category", e.target.value)} required><option value="">Choose category</option>{categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}</select></label>}
        {form.scope === "products" && <div className="promo-product-picker"><span>SELECT PRODUCTS</span><div>{products.map(p => <label key={p.id}><input type="checkbox" checked={form.productIds.includes(String(p.id))} onChange={e => update("productIds", e.target.checked ? [...form.productIds, String(p.id)] : form.productIds.filter(id => id !== String(p.id)))}/>{p.name}</label>)}</div></div>}
        <label className="promo-enable"><input type="checkbox" checked={form.enabled} onChange={e => update("enabled", e.target.checked)}/> Coupon enabled</label>
      </div>
      {error && <p className="admin-error">{error}</p>}
      <div className="admin-modal-actions"><button type="button" className="admin-secondary" onClick={() => setShowForm(false)}>CANCEL</button><button type="submit" className="admin-primary">{editingId ? "SAVE CHANGES" : "CREATE COUPON"}</button></div>
    </form></div>}
  </div>;
}
