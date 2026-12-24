import { useEffect, useMemo, useState } from "react";
import { FileText, Eye, EyeOff, Save, Search, RotateCcw, ExternalLink } from "lucide-react";
import "./WebsitePages.css";

export const WEBSITE_PAGES_KEY = "Varahaa Boutique & Fancy_website_pages_v1";
export const WEBSITE_PAGES_EVENT = "Varahaa Boutique & Fancy-website-pages-updated";

export const DEFAULT_WEBSITE_PAGES = [
  { id: "about", title: "About Us", path: "/about", category: "Brand", published: true, metaTitle: "About Varahaa Boutique & Fancy", metaDescription: "Discover the story and philosophy behind Varahaa Boutique & Fancy.", content: "Varahaa Boutique & Fancy is built around thoughtful everyday pieces, considered details and effortless personal style.\n\nOur approach is simple: create versatile clothing that feels good to wear and easy to make your own. We believe great style should fit naturally into everyday life." },
  { id: "contact", title: "Contact Us", path: "/contact", category: "Customer Care", published: true, metaTitle: "Contact Varahaa Boutique & Fancy", metaDescription: "Get in touch with the Varahaa Boutique & Fancy customer care team.", content: "We are here to help with your orders, products and shopping experience.\n\nCustomer care: support@Varahaa Boutique & Fancy.in\nBusiness hours: Monday to Saturday, 10:00 AM – 6:00 PM\n\nPlease include your order reference when contacting us about an existing order." },
  { id: "faqs", title: "Frequently Asked Questions", path: "/faqs", category: "Customer Care", published: true, metaTitle: "Varahaa Boutique & Fancy FAQs", metaDescription: "Answers to common questions about shopping with Varahaa Boutique & Fancy.", content: "How can I place an order?\nBrowse the collection, choose your preferred size and add the item to your bag. Continue to checkout to place your order.\n\nCan I change or cancel an order?\nContact customer care as soon as possible. Changes may not be possible once an order has been processed.\n\nHow can I track my order?\nOrder tracking details will be shared when the relevant delivery service is connected." },
  { id: "privacy", title: "Privacy Policy", path: "/privacy", category: "Legal", published: true, metaTitle: "Varahaa Boutique & Fancy Privacy Policy", metaDescription: "How Varahaa Boutique & Fancy handles customer information.", content: "Varahaa Boutique & Fancy respects your privacy. Information submitted through this demo storefront is stored locally in your browser.\n\nWhen the production backend is connected, this policy must be updated to explain what personal information is collected, why it is used, how long it is retained, and how customers can exercise their rights.\n\nFor privacy questions, contact support@Varahaa Boutique & Fancy.in." },
  { id: "terms", title: "Terms & Conditions", path: "/terms", category: "Legal", published: true, metaTitle: "Varahaa Boutique & Fancy Terms & Conditions", metaDescription: "Terms that apply when using the Varahaa Boutique & Fancy website.", content: "By using this website, you agree to use it lawfully and provide accurate information when placing an order.\n\nProduct availability, prices and offers may change. Orders, payments, cancellations and returns will be governed by the final policies published by Varahaa Boutique & Fancy.\n\nThis is a frontend demonstration. No real payment is collected and demo orders are stored in this browser." },
  { id: "shipping", title: "Shipping & Delivery", path: "/shipping", category: "Policies", published: true, metaTitle: "Varahaa Boutique & Fancy Shipping Policy", metaDescription: "Shipping and delivery information for Varahaa Boutique & Fancy orders.", content: "Shipping charges and estimated delivery timelines will be shown during checkout once delivery services are configured.\n\nPlease ensure your delivery address and contact details are accurate. Delivery timelines may vary by location and service availability." },
  { id: "returns", title: "Returns & Refunds", path: "/returns", category: "Policies", published: true, metaTitle: "Varahaa Boutique & Fancy Returns & Refunds", metaDescription: "Information about returns, exchanges and refunds.", content: "For help with a return, exchange or damaged item, contact support@Varahaa Boutique & Fancy.in with your order reference and a description of the issue.\n\nThe final return window, eligibility conditions, exchange process and refund timelines must be confirmed by Varahaa Boutique & Fancy before the store goes live." },
];

export function readWebsitePages() {
  try {
    const saved = JSON.parse(localStorage.getItem(WEBSITE_PAGES_KEY) || "null");
    if (!Array.isArray(saved)) return DEFAULT_WEBSITE_PAGES;
    return DEFAULT_WEBSITE_PAGES.map((base) => saved.find((p) => p.id === base.id) || base).concat(saved.filter((p) => !DEFAULT_WEBSITE_PAGES.some((base) => base.id === p.id)));
  } catch { return DEFAULT_WEBSITE_PAGES; }
}

export default function WebsitePages() {
  const [pages, setPages] = useState(readWebsitePages);
  const [selectedId, setSelectedId] = useState("about");
  const [search, setSearch] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const selected = pages.find((page) => page.id === selectedId) || pages[0];
  const filtered = useMemo(() => pages.filter((p) => `${p.title} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [pages, search]);

  useEffect(() => { localStorage.setItem(WEBSITE_PAGES_KEY, JSON.stringify(pages)); }, [pages]);
  const update = (field, value) => setPages((current) => current.map((p) => p.id === selectedId ? { ...p, [field]: value } : p));
  const save = () => {
    localStorage.setItem(WEBSITE_PAGES_KEY, JSON.stringify(pages));
    window.dispatchEvent(new Event(WEBSITE_PAGES_EVENT));
    setSavedMessage("Changes saved to the storefront.");
    window.setTimeout(() => setSavedMessage(""), 2600);
  };
  const reset = () => {
    if (!window.confirm("Restore all website pages to their default demo content?")) return;
    setPages(DEFAULT_WEBSITE_PAGES);
    localStorage.setItem(WEBSITE_PAGES_KEY, JSON.stringify(DEFAULT_WEBSITE_PAGES));
    window.dispatchEvent(new Event(WEBSITE_PAGES_EVENT));
    setSavedMessage("Default page content restored.");
  };

  return <div className="wp-admin">
    <div className="wp-heading"><div><span className="wp-eyebrow">CONTENT MANAGEMENT</span><h1>Website Pages</h1><p>Manage the information and policy pages displayed on your Varahaa Boutique & Fancy storefront.</p></div><button className="wp-reset" onClick={reset}><RotateCcw size={15}/> Restore defaults</button></div>
    <div className="wp-layout">
      <aside className="wp-list-panel"><div className="wp-search"><Search size={16}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search pages"/></div><div className="wp-page-list">{filtered.map((page) => <button key={page.id} className={`wp-page-option ${selectedId === page.id ? "selected" : ""}`} onClick={() => { setSelectedId(page.id); setSavedMessage(""); }}><span className="wp-page-icon"><FileText size={17}/></span><span className="wp-page-name"><b>{page.title}</b><small>{page.category}</small></span><span className={`wp-status ${page.published ? "published" : "draft"}`}>{page.published ? "Live" : "Hidden"}</span></button>)}</div><div className="wp-list-foot">{pages.filter((p) => p.published).length} of {pages.length} pages published</div></aside>
      {selected && <section className="wp-editor"><div className="wp-editor-top"><div><span className="wp-eyebrow">EDIT PAGE</span><h2>{selected.title}</h2><a href={selected.path} target="_blank" rel="noreferrer">{selected.path} <ExternalLink size={13}/></a></div><label className="wp-publish-toggle"><input type="checkbox" checked={selected.published} onChange={(e) => update("published", e.target.checked)}/><span>{selected.published ? <Eye size={15}/> : <EyeOff size={15}/>} {selected.published ? "Published" : "Unpublished"}</span></label></div>
        <div className="wp-form-grid"><label>Page title<input value={selected.title} onChange={(e) => update("title", e.target.value)} maxLength={90}/></label><label>Page URL<input value={selected.path} readOnly/></label><label className="wp-wide">SEO title<input value={selected.metaTitle || ""} onChange={(e) => update("metaTitle", e.target.value)} maxLength={65} placeholder="Search engine title"/></label><label className="wp-wide">SEO description<textarea rows={2} value={selected.metaDescription || ""} onChange={(e) => update("metaDescription", e.target.value)} maxLength={180} placeholder="Short description for search engines"/></label><label className="wp-wide">Page content<textarea className="wp-content-input" rows={15} value={selected.content} onChange={(e) => update("content", e.target.value)} placeholder="Write your page content here. Separate paragraphs with a blank line."/></label></div>
        <div className="wp-editor-bottom"><span>{savedMessage || "Changes are saved in this browser until backend integration."}</span><button onClick={save}><Save size={16}/> Save page</button></div>
      </section>}
    </div>
    <p className="wp-demo-note">Demo mode: page content is stored in localStorage. Review and replace the sample legal and delivery-policy wording with approved business terms before publishing the live store.</p>
  </div>;
}
