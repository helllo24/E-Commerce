import { useEffect, useState } from "react";
import { Plus, Trash2, ChevronUp, ChevronDown, Save, RotateCcw, Eye } from "lucide-react";

export const NAV_FOOTER_KEY = "Varahaa Boutique & Fancy_navigation_footer_v1";
export const NAV_FOOTER_EVENT = "Varahaa Boutique & Fancy-navigation-footer-updated";

export const DEFAULT_NAV_FOOTER = {
  header: [
    { id: "home", label: "Home", path: "/", enabled: true },
    { id: "women", label: "Women", path: "/women", enabled: true },
    { id: "men", label: "Men", path: "/men", enabled: true },
    { id: "collections", label: "Collections", path: "/collections", enabled: true },
    { id: "new", label: "New Arrivals", path: "/new-arrivals", enabled: true },
    { id: "sale", label: "Sale", path: "/sale", enabled: true },
  ],
  footer: [
    { id: "shop", title: "SHOP", links: [{ id: "women", label: "Women", path: "/women" }, { id: "men", label: "Men", path: "/men" }, { id: "new", label: "New Arrivals", path: "/new-arrivals" }, { id: "sale", label: "Sale", path: "/sale" }] },
    { id: "help", title: "HELP", links: [{ id: "shipping", label: "Shipping & Delivery", path: "/shipping" }, { id: "returns", label: "Returns & Exchanges", path: "/returns" }, { id: "faqs", label: "FAQs", path: "/faqs" }, { id: "contact", label: "Contact Us", path: "/contact" }] },
    { id: "about", title: "ABOUT Varahaa Boutique & Fancy", links: [{ id: "story", label: "Our Story", path: "/about" }, { id: "privacy", label: "Privacy Policy", path: "/privacy" }, { id: "terms", label: "Terms & Conditions", path: "/terms" }] },
  ],
  brandDescription: "Thoughtful everyday pieces. Made to move with you.",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  copyright: "© 2026 Varahaa Boutique & Fancy. ALL RIGHTS RESERVED.",
  bottomText: "MADE FOR EVERYDAY LIVING.",
  regionText: "INDIA · INR ₹",
};

export function readNavigationFooter() {
  try {
    const value = JSON.parse(localStorage.getItem(NAV_FOOTER_KEY));
    if (!value) return DEFAULT_NAV_FOOTER;
    return { ...DEFAULT_NAV_FOOTER, ...value };
  } catch { return DEFAULT_NAV_FOOTER; }
}

function makeId() { return `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; }

export default function NavigationFooter() {
  const [config, setConfig] = useState(readNavigationFooter);
  const [saved, setSaved] = useState(false);
  const [section, setSection] = useState("header");
  useEffect(() => {
    const sync = () => setConfig(readNavigationFooter());
    window.addEventListener(NAV_FOOTER_EVENT, sync);
    return () => window.removeEventListener(NAV_FOOTER_EVENT, sync);
  }, []);
  const update = (key, value) => { setConfig((old) => ({ ...old, [key]: value })); setSaved(false); };
  const updateHeader = (id, patch) => update("header", config.header.map((item) => item.id === id ? { ...item, ...patch } : item));
  const moveHeader = (index, direction) => {
    const next = [...config.header]; const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]]; update("header", next);
  };
  const addHeader = () => update("header", [...config.header, { id: makeId(), label: "New link", path: "/collections", enabled: true }]);
  const updateGroup = (groupId, patch) => update("footer", config.footer.map((g) => g.id === groupId ? { ...g, ...patch } : g));
  const updateFooterLink = (groupId, linkId, patch) => update("footer", config.footer.map((g) => g.id === groupId ? { ...g, links: g.links.map((l) => l.id === linkId ? { ...l, ...patch } : l) } : g));
  const save = () => { localStorage.setItem(NAV_FOOTER_KEY, JSON.stringify(config)); window.dispatchEvent(new Event(NAV_FOOTER_EVENT)); setSaved(true); };
  const reset = () => { if (window.confirm("Restore the default navigation and footer?")) { setConfig(DEFAULT_NAV_FOOTER); localStorage.setItem(NAV_FOOTER_KEY, JSON.stringify(DEFAULT_NAV_FOOTER)); window.dispatchEvent(new Event(NAV_FOOTER_EVENT)); setSaved(true); } };
  return <div className="admin-page nav-footer-page">
    <div className="admin-page-heading"><div><span className="admin-muted">STORE DESIGN</span><h1>Navigation & Footer</h1><p>Manage the customer-facing header menu, footer links and store information.</p></div><div className="nav-footer-actions"><button className="admin-secondary" onClick={reset}><RotateCcw size={16}/> Reset defaults</button><button className="admin-primary" onClick={save}><Save size={16}/> Save changes</button></div></div>
    {saved && <div className="nav-footer-success">Changes saved. The storefront has been updated in this browser.</div>}
    <div className="nav-footer-tabs"><button className={section === "header" ? "active" : ""} onClick={() => setSection("header")}>Header navigation</button><button className={section === "footer" ? "active" : ""} onClick={() => setSection("footer")}>Footer links</button><button className={section === "branding" ? "active" : ""} onClick={() => setSection("branding")}>Footer information</button></div>
    {section === "header" && <section className="nav-footer-panel"><div className="nav-footer-panel-head"><div><h2>Header menu items</h2><p>Change labels, destinations, visibility and display order.</p></div><button className="admin-primary" onClick={addHeader}><Plus size={16}/> Add menu item</button></div>
      {config.header.map((item, index) => <div className="nav-footer-item" key={item.id}><div className="nav-footer-order"><button disabled={index === 0} onClick={() => moveHeader(index, -1)} aria-label="Move up"><ChevronUp size={16}/></button><button disabled={index === config.header.length - 1} onClick={() => moveHeader(index, 1)} aria-label="Move down"><ChevronDown size={16}/></button></div><label>Menu label<input value={item.label} onChange={(e) => updateHeader(item.id, { label: e.target.value })}/></label><label>Link path<input value={item.path} onChange={(e) => updateHeader(item.id, { path: e.target.value })} placeholder="/collections"/></label><label className="nav-footer-toggle"><input type="checkbox" checked={item.enabled !== false} onChange={(e) => updateHeader(item.id, { enabled: e.target.checked })}/> Visible</label><button className="admin-icon-btn danger" onClick={() => update("header", config.header.filter((x) => x.id !== item.id))} aria-label="Delete menu item"><Trash2 size={16}/></button></div>)}
      <p className="nav-footer-hint">Use internal paths such as /women or /about. External URLs can be used in footer links.</p>
    </section>}
    {section === "footer" && <section className="nav-footer-panel"><div className="nav-footer-panel-head"><div><h2>Footer sections</h2><p>Edit section headings and the links shown below each heading.</p></div><button className="admin-primary" onClick={() => update("footer", [...config.footer, { id: makeId(), title: "NEW SECTION", links: [] }])}><Plus size={16}/> Add section</button></div>
      {config.footer.map((group) => <div className="nav-footer-group" key={group.id}><div className="nav-footer-group-title"><label>Section heading<input value={group.title} onChange={(e) => updateGroup(group.id, { title: e.target.value })}/></label><button className="admin-icon-btn danger" onClick={() => update("footer", config.footer.filter((g) => g.id !== group.id))} aria-label="Delete footer section"><Trash2 size={16}/></button></div>
        {group.links.map((link) => <div className="nav-footer-item nested" key={link.id}><label>Link label<input value={link.label} onChange={(e) => updateFooterLink(group.id, link.id, { label: e.target.value })}/></label><label>Link path / URL<input value={link.path} onChange={(e) => updateFooterLink(group.id, link.id, { path: e.target.value })}/></label><button className="admin-icon-btn danger" onClick={() => updateGroup(group.id, { links: group.links.filter((l) => l.id !== link.id) })} aria-label="Delete footer link"><Trash2 size={16}/></button></div>)}
        <button className="nav-footer-add-link" onClick={() => updateGroup(group.id, { links: [...group.links, { id: makeId(), label: "New link", path: "/" }] })}><Plus size={14}/> Add link</button>
      </div>)}
    </section>}
    {section === "branding" && <section className="nav-footer-panel"><h2>Footer information</h2><p>Update the brand description, social destinations and footer bottom text.</p><div className="nav-footer-form-grid"><label>Brand description<textarea value={config.brandDescription} onChange={(e) => update("brandDescription", e.target.value)}/></label><label>Instagram URL<input value={config.instagram} onChange={(e) => update("instagram", e.target.value)}/></label><label>Facebook URL<input value={config.facebook} onChange={(e) => update("facebook", e.target.value)}/></label><label>Copyright text<input value={config.copyright} onChange={(e) => update("copyright", e.target.value)}/></label><label>Footer bottom message<input value={config.bottomText} onChange={(e) => update("bottomText", e.target.value)}/></label><label>Region / currency text<input value={config.regionText} onChange={(e) => update("regionText", e.target.value)}/></label></div></section>}
    <div className="nav-footer-preview"><Eye size={17}/> Save changes to apply them to the customer-facing header and footer.</div>
  </div>;
}
