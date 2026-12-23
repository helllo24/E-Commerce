import { useEffect, useState } from "react";
import {
  Save, Upload, Plus, Trash2, ArrowUp, ArrowDown,
  Eye, EyeOff, RotateCcw, PanelsTopLeft
} from "lucide-react";
import "./HomepageCMS.css";

export const HOMEPAGE_CMS_KEY = "aurel_homepage_cms_v1";

export const DEFAULT_HOMEPAGE_CMS = {
  announcement: {
    enabled: true,
    leftText: "NEW SEASON, NEW YOU",
    message: "EXTRA 10% OFF ON YOUR FIRST ORDER · USE AUREL10",
    rightText: "FREE SHIPPING ABOVE ₹1,999",
  },
  hero: {
    enabled: true,
    eyebrow: "THE AUREL EDIT · 2026",
    title: "Style that",
    titleEmphasis: "feels like you.",
    subtitle: "Everyday essentials. Thoughtfully selected.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90",
    primaryText: "SHOP WOMEN",
    primaryLink: "/women",
    secondaryText: "SHOP MEN",
    secondaryLink: "/men",
  },
  promo: {
    enabled: true,
    eyebrow: "THE WARDROBE REFRESH",
    title: "Good style.",
    titleEmphasis: "Better days.",
    subtitle: "Pieces you will reach for, season after season.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=85",
    buttonText: "EXPLORE THE COLLECTION",
    buttonLink: "/collections",
  },
  sections: [
    { id: "categories", label: "Shop by category", enabled: true },
    { id: "newArrivals", label: "New arrivals", enabled: true },
    { id: "promo", label: "Promotional banner", enabled: true },
    { id: "bestsellers", label: "Bestsellers", enabled: true },
    { id: "sale", label: "Sale banner", enabled: true },
    { id: "newsletter", label: "Newsletter", enabled: true },
  ],
  published: true,
  updatedAt: null,
};

export function readHomepageCMS() {
  try {
    const saved = localStorage.getItem(HOMEPAGE_CMS_KEY);
    if (!saved) return DEFAULT_HOMEPAGE_CMS;
    const parsed = JSON.parse(saved);
    return {
      ...DEFAULT_HOMEPAGE_CMS,
      ...parsed,
      announcement: { ...DEFAULT_HOMEPAGE_CMS.announcement, ...parsed.announcement },
      hero: { ...DEFAULT_HOMEPAGE_CMS.hero, ...parsed.hero },
      promo: { ...DEFAULT_HOMEPAGE_CMS.promo, ...parsed.promo },
      sections: Array.isArray(parsed.sections) ? parsed.sections : DEFAULT_HOMEPAGE_CMS.sections,
    };
  } catch {
    return DEFAULT_HOMEPAGE_CMS;
  }
}

function ImageField({ label, value, onChange }) {
  const [error, setError] = useState("");
  function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 1.2 * 1024 * 1024) {
      setError("Please use an image smaller than 1.2 MB in this browser demo.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  }
  return (
    <div className="cms-field cms-field-wide">
      <label>{label}</label>
      <input value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder="Paste an image URL..." />
      <div className="cms-image-tools">
        {value && <img src={value} alt={`${label} preview`} />}
        <label className="cms-upload-button">
          <Upload size={15} /> Upload image
          <input type="file" accept="image/*" onChange={upload} />
        </label>
      </div>
      {error && <small className="cms-error">{error}</small>}
    </div>
  );
}

function TextField({ label, value, onChange, wide = false, multiline = false, placeholder = "" }) {
  return (
    <div className={`cms-field ${wide ? "cms-field-wide" : ""}`}>
      <label>{label}</label>
      {multiline
        ? <textarea rows="3" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        : <input value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />}
    </div>
  );
}

export default function HomepageCMS() {
  const [cms, setCms] = useState(() => readHomepageCMS());
  const [savedMessage, setSavedMessage] = useState("");
  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    const sync = () => setCms(readHomepageCMS());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const updateGroup = (group, key, value) => {
    setCms((old) => ({ ...old, [group]: { ...old[group], [key]: value } }));
    setSavedMessage("");
  };

  const save = (event) => {
    event.preventDefault();
    try {
      const next = { ...cms, updatedAt: new Date().toISOString() };
      localStorage.setItem(HOMEPAGE_CMS_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("aurel-homepage-updated"));
      setSavedMessage("Homepage content saved successfully. The storefront has been updated.");
    } catch {
      setSavedMessage("Could not save. Try using smaller images.");
    }
  };

  const reset = () => {
    if (!window.confirm("Reset homepage content to the original AUREL defaults?")) return;
    setCms(DEFAULT_HOMEPAGE_CMS);
    localStorage.removeItem(HOMEPAGE_CMS_KEY);
    window.dispatchEvent(new Event("aurel-homepage-updated"));
    setSavedMessage("Homepage content reset to defaults.");
  };

  const toggleSection = (id) => {
    setCms((old) => ({
      ...old,
      sections: old.sections.map((section) =>
        section.id === id ? { ...section, enabled: !section.enabled } : section
      ),
    }));
    setSavedMessage("");
  };

  const moveSection = (index, direction) => {
    setCms((old) => {
      const sections = [...old.sections];
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= sections.length) return old;
      [sections[index], sections[nextIndex]] = [sections[nextIndex], sections[index]];
      return { ...old, sections };
    });
    setSavedMessage("");
  };

  const tabs = [
    ["hero", "Hero banner"],
    ["announcement", "Announcement bar"],
    ["promo", "Promotional banner"],
    ["sections", "Homepage sections"],
  ];

  return (
    <form className="homepage-cms" onSubmit={save}>
      <div className="admin-page-heading cms-heading">
        <div>
          <p className="admin-kicker">STOREFRONT CONTENT</p>
          <h1>Homepage CMS</h1>
          <p className="admin-muted">Edit the content customers see on the AUREL homepage.</p>
        </div>
        <div className="cms-heading-actions">
          <span className={`cms-publish-state ${cms.published ? "is-published" : "is-draft"}`}>
            {cms.published ? "Published" : "Draft"}
          </span>
          <button type="button" className="admin-secondary" onClick={reset}><RotateCcw size={15} /> Reset</button>
          <button type="submit" className="admin-primary"><Save size={15} /> Save changes</button>
        </div>
      </div>

      <div className="cms-notice">
        <PanelsTopLeft size={18} />
        <div><b>Frontend preview mode</b><p>Changes are saved in this browser and synchronised with the customer homepage. Spring Boot and cloud image storage will replace this demo storage later.</p></div>
      </div>

      <div className="cms-layout">
        <aside className="cms-tabs">
          {tabs.map(([id, label]) => (
            <button type="button" key={id} className={activeTab === id ? "active" : ""} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
          <div className="cms-publish-card">
            <b>Homepage visibility</b>
            <p>{cms.published ? "Your saved content is visible on the storefront." : "The homepage content is currently in draft mode."}</p>
            <button type="button" className="cms-toggle" onClick={() => { setCms((old) => ({ ...old, published: !old.published })); setSavedMessage(""); }}>
              {cms.published ? <><EyeOff size={15}/> Unpublish homepage</> : <><Eye size={15}/> Publish homepage</>}
            </button>
          </div>
        </aside>

        <div className="cms-editor">
          {activeTab === "hero" && <>
            <div className="cms-section-title"><span>01 / HERO</span><h2>Main hero banner</h2><p>Control the first visual customers see when they visit AUREL.</p></div>
            <label className="cms-check"><input type="checkbox" checked={cms.hero.enabled} onChange={(e) => updateGroup("hero", "enabled", e.target.checked)} /> Show hero banner on homepage</label>
            <div className="cms-fields">
              <TextField label="Eyebrow text" value={cms.hero.eyebrow} onChange={(v) => updateGroup("hero", "eyebrow", v)} wide />
              <TextField label="Main heading" value={cms.hero.title} onChange={(v) => updateGroup("hero", "title", v)} />
              <TextField label="Emphasised heading" value={cms.hero.titleEmphasis} onChange={(v) => updateGroup("hero", "titleEmphasis", v)} />
              <TextField label="Subtitle" value={cms.hero.subtitle} onChange={(v) => updateGroup("hero", "subtitle", v)} wide multiline />
              <ImageField label="Hero image" value={cms.hero.image} onChange={(v) => updateGroup("hero", "image", v)} />
              <TextField label="Primary button text" value={cms.hero.primaryText} onChange={(v) => updateGroup("hero", "primaryText", v)} />
              <TextField label="Primary button link" value={cms.hero.primaryLink} onChange={(v) => updateGroup("hero", "primaryLink", v)} />
              <TextField label="Secondary button text" value={cms.hero.secondaryText} onChange={(v) => updateGroup("hero", "secondaryText", v)} />
              <TextField label="Secondary button link" value={cms.hero.secondaryLink} onChange={(v) => updateGroup("hero", "secondaryLink", v)} />
            </div>
          </>}

          {activeTab === "announcement" && <>
            <div className="cms-section-title"><span>02 / ANNOUNCEMENT</span><h2>Announcement bar</h2><p>Manage the slim promotional strip at the top of the storefront.</p></div>
            <label className="cms-check"><input type="checkbox" checked={cms.announcement.enabled} onChange={(e) => updateGroup("announcement", "enabled", e.target.checked)} /> Show announcement bar</label>
            <div className="cms-fields">
              <TextField label="Left message" value={cms.announcement.leftText} onChange={(v) => updateGroup("announcement", "leftText", v)} />
              <TextField label="Main promotion" value={cms.announcement.message} onChange={(v) => updateGroup("announcement", "message", v)} />
              <TextField label="Right message" value={cms.announcement.rightText} onChange={(v) => updateGroup("announcement", "rightText", v)} />
            </div>
            <div className="cms-announcement-preview">{cms.announcement.leftText}<b>{cms.announcement.message}</b>{cms.announcement.rightText}</div>
          </>}

          {activeTab === "promo" && <>
            <div className="cms-section-title"><span>03 / PROMOTION</span><h2>Promotional banner</h2><p>Edit the large campaign banner displayed between homepage sections.</p></div>
            <label className="cms-check"><input type="checkbox" checked={cms.promo.enabled} onChange={(e) => updateGroup("promo", "enabled", e.target.checked)} /> Show promotional banner</label>
            <div className="cms-fields">
              <TextField label="Eyebrow text" value={cms.promo.eyebrow} onChange={(v) => updateGroup("promo", "eyebrow", v)} wide />
              <TextField label="Main heading" value={cms.promo.title} onChange={(v) => updateGroup("promo", "title", v)} />
              <TextField label="Emphasised heading" value={cms.promo.titleEmphasis} onChange={(v) => updateGroup("promo", "titleEmphasis", v)} />
              <TextField label="Subtitle" value={cms.promo.subtitle} onChange={(v) => updateGroup("promo", "subtitle", v)} wide multiline />
              <ImageField label="Promotional image" value={cms.promo.image} onChange={(v) => updateGroup("promo", "image", v)} />
              <TextField label="Button text" value={cms.promo.buttonText} onChange={(v) => updateGroup("promo", "buttonText", v)} />
              <TextField label="Button link" value={cms.promo.buttonLink} onChange={(v) => updateGroup("promo", "buttonLink", v)} />
            </div>
          </>}

          {activeTab === "sections" && <>
            <div className="cms-section-title"><span>04 / LAYOUT</span><h2>Homepage sections</h2><p>Choose which homepage sections are visible and change their display order.</p></div>
            <div className="cms-section-list">
              {cms.sections.map((section, index) => (
                <div className="cms-section-row" key={section.id}>
                  <div className="cms-section-row-name"><span className="cms-section-number">{String(index + 1).padStart(2, "0")}</span><div><b>{section.label}</b><small>{section.enabled ? "Visible on storefront" : "Hidden from storefront"}</small></div></div>
                  <div className="cms-section-row-actions">
                    <button type="button" aria-label="Move section up" disabled={index === 0} onClick={() => moveSection(index, -1)}><ArrowUp size={16}/></button>
                    <button type="button" aria-label="Move section down" disabled={index === cms.sections.length - 1} onClick={() => moveSection(index, 1)}><ArrowDown size={16}/></button>
                    <button type="button" className={section.enabled ? "cms-visible" : ""} onClick={() => toggleSection(section.id)}>{section.enabled ? <Eye size={16}/> : <EyeOff size={16}/>}</button>
                  </div>
                </div>
              ))}
            </div>
            <p className="cms-helper">Section order and visibility are applied after you save. The current storefront layout supports these six sections.</p>
          </>}
        </div>
      </div>

      {savedMessage && <div className={`cms-save-message ${savedMessage.startsWith("Could") ? "error" : ""}`}>{savedMessage}</div>}
      <div className="cms-bottom-save"><span>Remember to save your changes before leaving this page.</span><button type="submit" className="admin-primary"><Save size={15}/> Save homepage</button></div>
    </form>
  );
}
