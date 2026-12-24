
import { useEffect, useState } from "react";
import {
  Save,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  RotateCcw,
  PanelsTopLeft,
} from "lucide-react";

import "./HomepageCMS.css";

export const HOMEPAGE_CMS_KEY = "Varahaa Boutique & Fancy_homepage_cms_v1";

export const DEFAULT_HOMEPAGE_CMS = {
  announcement: {
    enabled: true,
    leftText: "NEW SEASON, NEW YOU",
    message: "EXTRA 10% OFF ON YOUR FIRST ORDER · USE Varahaa Boutique & Fancy10",
    rightText: "FREE SHIPPING ABOVE ₹1,999",
  },

  hero: {
    enabled: true,
    eyebrow: "THE Varahaa Boutique & Fancy EDIT · 2026",
    title: "Style that",
    titleEmphasis: "feels like you.",
    subtitle: "Everyday essentials. Thoughtfully selected.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90",
    primaryText: "SHOP WOMEN",
    primaryLink: "/women",
    secondaryText: "SHOP MEN",
    secondaryLink: "/men",

    desktopHeight: 420,
    tabletHeight: 340,
    mobileHeight: 260,
  },

  promo: {
    enabled: true,
    eyebrow: "THE WARDROBE REFRESH",
    title: "Good style.",
    titleEmphasis: "Better days.",
    subtitle: "Pieces you will reach for, season after season.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=85",
    buttonText: "EXPLORE THE COLLECTION",
    buttonLink: "/collections",

    desktopHeight: 440,
    tabletHeight: 380,
    mobileHeight: 390,
  },

  sale: {
    desktopHeight: 230,
    tabletHeight: 220,
    mobileHeight: 280,
  },

  typography: {
    headingFont: "Playfair Display",
    headingSize: 64,
    headingWeight: "500",
    headingColor: "#ffffff",
    subtitleFont: "DM Sans",
    subtitleSize: 15,
    subtitleColor: "#ffffff",
    alignment: "left",
    letterSpacing: 0,
  },

  appearance: {
    heroBackgroundColor: "#c8c2b7",
    heroOverlayColor: "#12110f",
    heroOverlayOpacity: 52,
    heroEyebrowColor: "#ffffff",

    primaryButtonBackground: "#ffffff",
    primaryButtonText: "#24231f",
    primaryButtonBorder: "#ffffff",

    secondaryButtonBackground: "#ffffff",
    secondaryButtonText: "#ffffff",
    secondaryButtonBorder: "#ffffff",

    announcementBackground: "#24231f",
    announcementText: "#ffffff",
    announcementAccent: "#e6d6c5",

    promoBackground: "#c5beb2",
    promoOverlayColor: "#f6f3ec",
    promoOverlayOpacity: 82,
    promoEyebrowColor: "#24231f",
    promoHeadingColor: "#24231f",
    promoSubtitleColor: "#57534c",
    promoButtonBackground: "#24231f",
    promoButtonText: "#ffffff",
    promoButtonBorder: "#24231f",
  },

  categories: {
  desktopHeight: 420,
  tabletHeight: 360,
  mobileHeight: 320,
  desktopColumns: 4,
  tabletColumns: 3,
  mobileColumns: 2,
  imageHeight: 260,
  headingSize: 32,
},

newArrivals: {
  desktopHeight: 600,
  tabletHeight: 540,
  mobileHeight: 520,
  desktopColumns: 4,
  tabletColumns: 3,
  mobileColumns: 2,
  imageHeight: 320,
  headingSize: 32,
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

      announcement: {
        ...DEFAULT_HOMEPAGE_CMS.announcement,
        ...parsed.announcement,
      },

      hero: {
        ...DEFAULT_HOMEPAGE_CMS.hero,
        ...parsed.hero,
      },

      promo: {
        ...DEFAULT_HOMEPAGE_CMS.promo,
        ...parsed.promo,
      },

      sale: {
        ...DEFAULT_HOMEPAGE_CMS.sale,
        ...parsed.sale,
      },

      typography: {
        ...DEFAULT_HOMEPAGE_CMS.typography,
        ...parsed.typography,
      },

      appearance: {
        ...DEFAULT_HOMEPAGE_CMS.appearance,
        ...parsed.appearance,
      },

      categories: {
  ...DEFAULT_HOMEPAGE_CMS.categories,
  ...parsed.categories,
},

newArrivals: {
  ...DEFAULT_HOMEPAGE_CMS.newArrivals,
  ...parsed.newArrivals,
},

      sections: Array.isArray(parsed.sections)
        ? parsed.sections
        : DEFAULT_HOMEPAGE_CMS.sections,
    };
  } catch {
    return DEFAULT_HOMEPAGE_CMS;
  }
}

/* ---------------- IMAGE FIELD ---------------- */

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
      setError("Please use an image smaller than 1.2 MB.");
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

      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste an image URL..."
      />

      <div className="cms-image-tools">
        {value && (
          <img src={value} alt={`${label} preview`} />
        )}

        <label className="cms-upload-button">
          <Upload size={15} />
          Upload image

          <input
            type="file"
            accept="image/*"
            onChange={upload}
          />
        </label>
      </div>

      {error && <small className="cms-error">{error}</small>}
    </div>
  );
}

/* ---------------- TEXT FIELD ---------------- */

function TextField({
  label,
  value,
  onChange,
  wide = false,
  multiline = false,
  placeholder = "",
}) {
  return (
    <div className={`cms-field ${wide ? "cms-field-wide" : ""}`}>
      <label>{label}</label>

      {multiline ? (
        <textarea
          rows="3"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

/* ---------------- SELECT FIELD ---------------- */

function TypographySelect({ label, value, onChange, options }) {
  return (
    <div className="cms-field">
      <label>{label}</label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ---------------- RANGE FIELD ---------------- */

function TypographyRange({
  label,
  value,
  onChange,
  min,
  max,
  suffix = "px",
}) {
  return (
    <div className="cms-field cms-typography-range">
      <label>
        {label}: <b>{value}{suffix}</b>
      </label>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/* ---------------- COLOR FIELD ---------------- */

function TypographyColor({ label, value, onChange }) {
  return (
    <div className="cms-field">
      <label>{label}</label>

      <div className="cms-color-control">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

        <span>{value}</span>
      </div>
    </div>
  );
}

/* =====================================================
   MAIN HOMEPAGE CMS
===================================================== */

export default function HomepageCMS() {
  const [cms, setCms] = useState(() => readHomepageCMS());

  const [savedMessage, setSavedMessage] = useState("");

  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    const sync = () => setCms(readHomepageCMS());

    window.addEventListener("storage", sync);

    return () => window.removeEventListener("storage", sync);
  }, []);

  /* ---------------- UPDATE FUNCTIONS ---------------- */

  const updateTypography = (key, value) => {
    setCms((old) => ({
      ...old,
      typography: {
        ...DEFAULT_HOMEPAGE_CMS.typography,
        ...old.typography,
        [key]: value,
      },
    }));

    setSavedMessage("");
  };

  const updateAppearance = (key, value) => {
    setCms((old) => ({
      ...old,
      appearance: {
        ...DEFAULT_HOMEPAGE_CMS.appearance,
        ...old.appearance,
        [key]: value,
      },
    }));

    setSavedMessage("");
  };

  const updateGroup = (group, key, value) => {
    setCms((old) => ({
      ...old,
      [group]: {
        ...DEFAULT_HOMEPAGE_CMS[group],
        ...old[group],
        [key]: value,
      },
    }));

    setSavedMessage("");
  };

  /* ---------------- SAVE ---------------- */

  const save = (event) => {
    event.preventDefault();

    try {
      const next = {
        ...cms,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        HOMEPAGE_CMS_KEY,
        JSON.stringify(next)
      );

      window.dispatchEvent(
        new Event("Varahaa Boutique & Fancy-homepage-updated")
      );

      setSavedMessage(
        "Homepage content saved successfully. The storefront has been updated."
      );
    } catch {
      setSavedMessage(
        "Could not save. Try using smaller images."
      );
    }
  };

  /* ---------------- RESET ---------------- */

  const reset = () => {
    if (
      !window.confirm(
        "Reset homepage content to the original Varahaa Boutique & Fancy defaults?"
      )
    ) {
      return;
    }

    setCms(DEFAULT_HOMEPAGE_CMS);

    localStorage.removeItem(HOMEPAGE_CMS_KEY);

    window.dispatchEvent(
      new Event("Varahaa Boutique & Fancy-homepage-updated")
    );

    setSavedMessage("Homepage content reset to defaults.");
  };

  /* ---------------- SECTION VISIBILITY ---------------- */

  const toggleSection = (id) => {
    setCms((old) => ({
      ...old,
      sections: old.sections.map((section) =>
        section.id === id
          ? { ...section, enabled: !section.enabled }
          : section
      ),
    }));

    setSavedMessage("");
  };

  /* ---------------- SECTION ORDER ---------------- */

  const moveSection = (index, direction) => {
    setCms((old) => {
      const sections = [...old.sections];

      const nextIndex = index + direction;

      if (
        nextIndex < 0 ||
        nextIndex >= sections.length
      ) {
        return old;
      }

      [sections[index], sections[nextIndex]] = [
        sections[nextIndex],
        sections[index],
      ];

      return {
        ...old,
        sections,
      };
    });

    setSavedMessage("");
  };

  /* ---------------- TABS ---------------- */

  const tabs = [
  ["hero", "Hero banner"],
  ["announcement", "Announcement bar"],
  ["promo", "Promotional banner"],
  ["sale", "Sale banner"],
  ["categories", "Shop by Category"],
  ["newArrivals", "New Arrivals"],
  ["sections", "Homepage sections"],
  ["typography", "Typography settings"],
  ["appearance", "Banner & color settings"],
];

  return (
    <form className="homepage-cms" onSubmit={save}>
      {/* HEADER */}

      <div className="admin-page-heading cms-heading">
        <div>
          <p className="admin-kicker">STOREFRONT CONTENT</p>

          <h1>Homepage CMS</h1>

          <p className="admin-muted">
            Edit the content customers see on the Varahaa Boutique & Fancy homepage.
          </p>
        </div>

        <div className="cms-heading-actions">
          <span
            className={`cms-publish-state ${
              cms.published ? "is-published" : "is-draft"
            }`}
          >
            {cms.published ? "Published" : "Draft"}
          </span>

          <button
            type="button"
            className="admin-secondary"
            onClick={reset}
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="submit"
            className="admin-primary"
          >
            <Save size={15} />
            Save changes
          </button>
        </div>
      </div>

      {/* NOTICE */}

      <div className="cms-notice">
        <PanelsTopLeft size={18} />

        <div>
          <b>Frontend preview mode</b>

          <p>
            Changes are saved in this browser and synchronised
            with the customer homepage. Spring Boot and cloud
            image storage will replace this demo storage later.
          </p>
        </div>
      </div>

      {/* CMS LAYOUT */}

      <div className="cms-layout">
        {/* SIDEBAR */}

        <aside className="cms-tabs">
          {tabs.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className={activeTab === id ? "active" : ""}
              onClick={() => setActiveTab(id)}
            >
              {label}
            </button>
          ))}

          <div className="cms-publish-card">
            <b>Homepage visibility</b>

            <p>
              {cms.published
                ? "Your saved content is visible on the storefront."
                : "The homepage content is currently in draft mode."}
            </p>

            <button
              type="button"
              className="cms-toggle"
              onClick={() => {
                setCms((old) => ({
                  ...old,
                  published: !old.published,
                }));

                setSavedMessage("");
              }}
            >
              {cms.published ? (
                <>
                  <EyeOff size={15} />
                  Unpublish homepage
                </>
              ) : (
                <>
                  <Eye size={15} />
                  Publish homepage
                </>
              )}
            </button>
          </div>
        </aside>

        {/* EDITOR */}

        <div className="cms-editor">


{/* ================= SHOP BY CATEGORY ================= */}

{activeTab === "categories" && (
  <>
    <div className="cms-section-title">
      <span>05 / CATEGORY LAYOUT</span>
      <h2>Shop by Category</h2>
      <p>
        Control the category section height, image size,
        heading size and number of columns on different devices.
      </p>
    </div>

    <div className="cms-appearance-group">
      <h3>Section height</h3>

      <div className="cms-fields">
        <TypographyRange
          label="Desktop height"
          value={cms.categories.desktopHeight ?? 420}
          min={250}
          max={900}
          onChange={(v) => updateGroup("categories", "desktopHeight", v)}
        />

        <TypographyRange
          label="Tablet height"
          value={cms.categories.tabletHeight ?? 360}
          min={200}
          max={800}
          onChange={(v) => updateGroup("categories", "tabletHeight", v)}
        />

        <TypographyRange
          label="Mobile height"
          value={cms.categories.mobileHeight ?? 320}
          min={200}
          max={700}
          onChange={(v) => updateGroup("categories", "mobileHeight", v)}
        />
      </div>
    </div>

    <div className="cms-appearance-group">
      <h3>Category columns</h3>

      <div className="cms-fields">
        <TypographyRange
          label="Desktop columns"
          value={cms.categories.desktopColumns ?? 4}
          min={1}
          max={6}
          suffix=" columns"
          onChange={(v) => updateGroup("categories", "desktopColumns", v)}
        />

        <TypographyRange
          label="Tablet columns"
          value={cms.categories.tabletColumns ?? 3}
          min={1}
          max={4}
          suffix=" columns"
          onChange={(v) => updateGroup("categories", "tabletColumns", v)}
        />

        <TypographyRange
          label="Mobile columns"
          value={cms.categories.mobileColumns ?? 2}
          min={1}
          max={3}
          suffix=" columns"
          onChange={(v) => updateGroup("categories", "mobileColumns", v)}
        />

        <TypographyRange
          label="Category image height"
          value={cms.categories.imageHeight ?? 260}
          min={100}
          max={600}
          onChange={(v) => updateGroup("categories", "imageHeight", v)}
        />

        <TypographyRange
          label="Section heading size"
          value={cms.categories.headingSize ?? 32}
          min={18}
          max={60}
          onChange={(v) => updateGroup("categories", "headingSize", v)}
        />
      </div>
    </div>
  </>
)}

{/* ================= NEW ARRIVALS ================= */}

{activeTab === "newArrivals" && (
  <>
    <div className="cms-section-title">
      <span>06 / PRODUCT LAYOUT</span>
      <h2>New Arrivals</h2>
      <p>
        Control the New Arrivals section height, product
        image size, heading size and product columns.
      </p>
    </div>

    <div className="cms-appearance-group">
      <h3>Section height</h3>

      <div className="cms-fields">
        <TypographyRange
          label="Desktop height"
          value={cms.newArrivals.desktopHeight ?? 600}
          min={250}
          max={1000}
          onChange={(v) => updateGroup("newArrivals", "desktopHeight", v)}
        />

        <TypographyRange
          label="Tablet height"
          value={cms.newArrivals.tabletHeight ?? 540}
          min={250}
          max={900}
          onChange={(v) => updateGroup("newArrivals", "tabletHeight", v)}
        />

        <TypographyRange
          label="Mobile height"
          value={cms.newArrivals.mobileHeight ?? 520}
          min={250}
          max={900}
          onChange={(v) => updateGroup("newArrivals", "mobileHeight", v)}
        />
      </div>
    </div>

    <div className="cms-appearance-group">
      <h3>Product grid layout</h3>

      <div className="cms-fields">
        <TypographyRange
          label="Desktop columns"
          value={cms.newArrivals.desktopColumns ?? 4}
          min={1}
          max={6}
          suffix=" columns"
          onChange={(v) => updateGroup("newArrivals", "desktopColumns", v)}
        />

        <TypographyRange
          label="Tablet columns"
          value={cms.newArrivals.tabletColumns ?? 3}
          min={1}
          max={4}
          suffix=" columns"
          onChange={(v) => updateGroup("newArrivals", "tabletColumns", v)}
        />

        <TypographyRange
          label="Mobile columns"
          value={cms.newArrivals.mobileColumns ?? 2}
          min={1}
          max={3}
          suffix=" columns"
          onChange={(v) => updateGroup("newArrivals", "mobileColumns", v)}
        />

        <TypographyRange
          label="Product image height"
          value={cms.newArrivals.imageHeight ?? 320}
          min={120}
          max={600}
          onChange={(v) => updateGroup("newArrivals", "imageHeight", v)}
        />

        <TypographyRange
          label="Section heading size"
          value={cms.newArrivals.headingSize ?? 32}
          min={18}
          max={60}
          onChange={(v) => updateGroup("newArrivals", "headingSize", v)}
        />
      </div>
    </div>
  </>
)}
np

          {/* ================= HERO ================= */}

          {activeTab === "hero" && (
            <>
              <div className="cms-section-title">
                <span>01 / HERO</span>
                <h2>Main hero banner</h2>
                <p>
                  Control the first visual customers see
                  when they visit Varahaa Boutique & Fancy.
                </p>
              </div>

              <label className="cms-check">
                <input
                  type="checkbox"
                  checked={cms.hero.enabled}
                  onChange={(e) =>
                    updateGroup("hero", "enabled", e.target.checked)
                  }
                />
                Show hero banner on homepage
              </label>

              <div className="cms-fields">
                <TextField
                  label="Eyebrow text"
                  value={cms.hero.eyebrow}
                  onChange={(v) => updateGroup("hero", "eyebrow", v)}
                  wide
                />

                <TextField
                  label="Main heading"
                  value={cms.hero.title}
                  onChange={(v) => updateGroup("hero", "title", v)}
                />

                <TextField
                  label="Emphasised heading"
                  value={cms.hero.titleEmphasis}
                  onChange={(v) =>
                    updateGroup("hero", "titleEmphasis", v)
                  }
                />

                <TextField
                  label="Subtitle"
                  value={cms.hero.subtitle}
                  onChange={(v) => updateGroup("hero", "subtitle", v)}
                  wide
                  multiline
                />

                <ImageField
                  label="Hero image"
                  value={cms.hero.image}
                  onChange={(v) => updateGroup("hero", "image", v)}
                />

                <TextField
                  label="Primary button text"
                  value={cms.hero.primaryText}
                  onChange={(v) =>
                    updateGroup("hero", "primaryText", v)
                  }
                />

                <TextField
                  label="Primary button link"
                  value={cms.hero.primaryLink}
                  onChange={(v) =>
                    updateGroup("hero", "primaryLink", v)
                  }
                />

                <TextField
                  label="Secondary button text"
                  value={cms.hero.secondaryText}
                  onChange={(v) =>
                    updateGroup("hero", "secondaryText", v)
                  }
                />

                <TextField
                  label="Secondary button link"
                  value={cms.hero.secondaryLink}
                  onChange={(v) =>
                    updateGroup("hero", "secondaryLink", v)
                  }
                />
              </div>

              <div className="cms-appearance-group">
                <h3>Hero banner height</h3>

                <p className="cms-helper">
                  Set a separate height for desktop, tablet and mobile.
                </p>

                <div className="cms-fields">
                  <TypographyRange
                    label="Desktop height"
                    value={cms.hero.desktopHeight ?? 420}
                    min={180}
                    max={800}
                    onChange={(v) =>
                      updateGroup("hero", "desktopHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Tablet height"
                    value={cms.hero.tabletHeight ?? 340}
                    min={180}
                    max={650}
                    onChange={(v) =>
                      updateGroup("hero", "tabletHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Mobile height"
                    value={cms.hero.mobileHeight ?? 260}
                    min={180}
                    max={600}
                    onChange={(v) =>
                      updateGroup("hero", "mobileHeight", v)
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* ================= ANNOUNCEMENT ================= */}

          {activeTab === "announcement" && (
            <>
              <div className="cms-section-title">
                <span>02 / ANNOUNCEMENT</span>
                <h2>Announcement bar</h2>
                <p>
                  Manage the promotional strip at the top
                  of the storefront.
                </p>
              </div>

              <label className="cms-check">
                <input
                  type="checkbox"
                  checked={cms.announcement.enabled}
                  onChange={(e) =>
                    updateGroup(
                      "announcement",
                      "enabled",
                      e.target.checked
                    )
                  }
                />
                Show announcement bar
              </label>

              <div className="cms-fields">
                <TextField
                  label="Left message"
                  value={cms.announcement.leftText}
                  onChange={(v) =>
                    updateGroup("announcement", "leftText", v)
                  }
                />

                <TextField
                  label="Main promotion"
                  value={cms.announcement.message}
                  onChange={(v) =>
                    updateGroup("announcement", "message", v)
                  }
                />

                <TextField
                  label="Right message"
                  value={cms.announcement.rightText}
                  onChange={(v) =>
                    updateGroup("announcement", "rightText", v)
                  }
                />
              </div>

              <div className="cms-announcement-preview">
                {cms.announcement.leftText}
                <b>{cms.announcement.message}</b>
                {cms.announcement.rightText}
              </div>
            </>
          )}

          {/* ================= PROMO ================= */}

          {activeTab === "promo" && (
            <>
              <div className="cms-section-title">
                <span>03 / PROMOTION</span>
                <h2>Promotional banner</h2>
                <p>
                  Edit the large campaign banner displayed
                  between homepage sections.
                </p>
              </div>

              <label className="cms-check">
                <input
                  type="checkbox"
                  checked={cms.promo.enabled}
                  onChange={(e) =>
                    updateGroup("promo", "enabled", e.target.checked)
                  }
                />
                Show promotional banner
              </label>

              <div className="cms-fields">
                <TextField
                  label="Eyebrow text"
                  value={cms.promo.eyebrow}
                  onChange={(v) => updateGroup("promo", "eyebrow", v)}
                  wide
                />

                <TextField
                  label="Main heading"
                  value={cms.promo.title}
                  onChange={(v) => updateGroup("promo", "title", v)}
                />

                <TextField
                  label="Emphasised heading"
                  value={cms.promo.titleEmphasis}
                  onChange={(v) =>
                    updateGroup("promo", "titleEmphasis", v)
                  }
                />

                <TextField
                  label="Subtitle"
                  value={cms.promo.subtitle}
                  onChange={(v) => updateGroup("promo", "subtitle", v)}
                  wide
                  multiline
                />

                <ImageField
                  label="Promotional image"
                  value={cms.promo.image}
                  onChange={(v) => updateGroup("promo", "image", v)}
                />

                <TextField
                  label="Button text"
                  value={cms.promo.buttonText}
                  onChange={(v) =>
                    updateGroup("promo", "buttonText", v)
                  }
                />

                <TextField
                  label="Button link"
                  value={cms.promo.buttonLink}
                  onChange={(v) =>
                    updateGroup("promo", "buttonLink", v)
                  }
                />
              </div>

              <div className="cms-appearance-group">
                <h3>Promotional banner height</h3>

                <p className="cms-helper">
                  Control the promotional banner height on each device.
                </p>

                <div className="cms-fields">
                  <TypographyRange
                    label="Desktop height"
                    value={cms.promo.desktopHeight ?? 440}
                    min={250}
                    max={800}
                    onChange={(v) =>
                      updateGroup("promo", "desktopHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Tablet height"
                    value={cms.promo.tabletHeight ?? 380}
                    min={220}
                    max={650}
                    onChange={(v) =>
                      updateGroup("promo", "tabletHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Mobile height"
                    value={cms.promo.mobileHeight ?? 390}
                    min={180}
                    max={600}
                    onChange={(v) =>
                      updateGroup("promo", "mobileHeight", v)
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* ================= SALE ================= */}

          {activeTab === "sale" && (
            <>
              <div className="cms-section-title">
                <span>04 / SALE</span>
                <h2>Sale banner</h2>
                <p>
                  Control the height of the sale campaign
                  banner across different screen sizes.
                </p>
              </div>

              <div className="cms-appearance-group">
                <h3>Sale banner height</h3>

                <p className="cms-helper">
                  Adjust the sale banner height independently
                  for desktop, tablet and mobile.
                </p>

                <div className="cms-fields">
                  <TypographyRange
                    label="Desktop height"
                    value={cms.sale.desktopHeight ?? 230}
                    min={150}
                    max={600}
                    onChange={(v) =>
                      updateGroup("sale", "desktopHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Tablet height"
                    value={cms.sale.tabletHeight ?? 220}
                    min={150}
                    max={500}
                    onChange={(v) =>
                      updateGroup("sale", "tabletHeight", v)
                    }
                  />

                  <TypographyRange
                    label="Mobile height"
                    value={cms.sale.mobileHeight ?? 280}
                    min={180}
                    max={600}
                    onChange={(v) =>
                      updateGroup("sale", "mobileHeight", v)
                    }
                  />
                </div>
              </div>
            </>
          )}

          {/* ================= APPEARANCE ================= */}

          {activeTab === "appearance" && (
            <>
              <div className="cms-section-title">
                <span>07 / VISUAL DESIGN</span>
                <h2>Banner & color settings</h2>
                <p>
                  Control banner overlays, backgrounds,
                  announcement colors and button colors.
                </p>
              </div>

              <div className="cms-appearance-group">
                <h3>Hero banner</h3>

                <div className="cms-fields">
                  <TypographyColor
                    label="Hero background color"
                    value={
                      cms.appearance.heroBackgroundColor || "#c8c2b7"
                    }
                    onChange={(v) =>
                      updateAppearance("heroBackgroundColor", v)
                    }
                  />

                  <TypographyColor
                    label="Image overlay color"
                    value={
                      cms.appearance.heroOverlayColor || "#12110f"
                    }
                    onChange={(v) =>
                      updateAppearance("heroOverlayColor", v)
                    }
                  />

                  <TypographyRange
                    label="Image overlay opacity"
                    value={cms.appearance.heroOverlayOpacity ?? 52}
                    min={0}
                    max={100}
                    suffix="%"
                    onChange={(v) =>
                      updateAppearance("heroOverlayOpacity", v)
                    }
                  />

                  <TypographyColor
                    label="Hero eyebrow text color"
                    value={
                      cms.appearance.heroEyebrowColor || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("heroEyebrowColor", v)
                    }
                  />

                  <TypographyColor
                    label="Primary button background"
                    value={
                      cms.appearance.primaryButtonBackground || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("primaryButtonBackground", v)
                    }
                  />

                  <TypographyColor
                    label="Primary button text"
                    value={
                      cms.appearance.primaryButtonText || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("primaryButtonText", v)
                    }
                  />

                  <TypographyColor
                    label="Primary button border"
                    value={
                      cms.appearance.primaryButtonBorder || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("primaryButtonBorder", v)
                    }
                  />

                  <TypographyColor
                    label="Secondary button background"
                    value={
                      cms.appearance.secondaryButtonBackground || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("secondaryButtonBackground", v)
                    }
                  />

                  <TypographyColor
                    label="Secondary button text"
                    value={
                      cms.appearance.secondaryButtonText || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("secondaryButtonText", v)
                    }
                  />

                  <TypographyColor
                    label="Secondary button border"
                    value={
                      cms.appearance.secondaryButtonBorder || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("secondaryButtonBorder", v)
                    }
                  />
                </div>
              </div>

              <div className="cms-appearance-group">
                <h3>Announcement bar</h3>

                <div className="cms-fields">
                  <TypographyColor
                    label="Announcement background"
                    value={
                      cms.appearance.announcementBackground || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("announcementBackground", v)
                    }
                  />

                  <TypographyColor
                    label="Announcement text"
                    value={
                      cms.appearance.announcementText || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("announcementText", v)
                    }
                  />

                  <TypographyColor
                    label="Announcement highlight"
                    value={
                      cms.appearance.announcementAccent || "#e6d6c5"
                    }
                    onChange={(v) =>
                      updateAppearance("announcementAccent", v)
                    }
                  />
                </div>
              </div>

              <div className="cms-appearance-group">
                <h3>Promotional banner</h3>

                <div className="cms-fields">
                  <TypographyColor
                    label="Promotional background"
                    value={
                      cms.appearance.promoBackground || "#c5beb2"
                    }
                    onChange={(v) =>
                      updateAppearance("promoBackground", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional overlay color"
                    value={
                      cms.appearance.promoOverlayColor || "#f6f3ec"
                    }
                    onChange={(v) =>
                      updateAppearance("promoOverlayColor", v)
                    }
                  />

                  <TypographyRange
                    label="Promotional overlay opacity"
                    value={cms.appearance.promoOverlayOpacity ?? 82}
                    min={0}
                    max={100}
                    suffix="%"
                    onChange={(v) =>
                      updateAppearance("promoOverlayOpacity", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional eyebrow text"
                    value={
                      cms.appearance.promoEyebrowColor || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("promoEyebrowColor", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional heading"
                    value={
                      cms.appearance.promoHeadingColor || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("promoHeadingColor", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional subtitle"
                    value={
                      cms.appearance.promoSubtitleColor || "#57534c"
                    }
                    onChange={(v) =>
                      updateAppearance("promoSubtitleColor", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional button background"
                    value={
                      cms.appearance.promoButtonBackground || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("promoButtonBackground", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional button text"
                    value={
                      cms.appearance.promoButtonText || "#ffffff"
                    }
                    onChange={(v) =>
                      updateAppearance("promoButtonText", v)
                    }
                  />

                  <TypographyColor
                    label="Promotional button border"
                    value={
                      cms.appearance.promoButtonBorder || "#24231f"
                    }
                    onChange={(v) =>
                      updateAppearance("promoButtonBorder", v)
                    }
                  />
                </div>
              </div>

              <div
                className="cms-appearance-preview"
                style={{
                  background:
                    cms.appearance.heroBackgroundColor || "#c8c2b7",
                }}
              >
                <div
                  className="cms-appearance-preview-overlay"
                  style={{
                    background:
                      cms.appearance.heroOverlayColor || "#12110f",
                    opacity:
                      (cms.appearance.heroOverlayOpacity ?? 52) / 100,
                  }}
                />

                <div
                  className="cms-appearance-preview-copy"
                  style={{
                    textAlign: cms.typography.alignment || "left",
                  }}
                >
                  <h3
                    style={{
                      color: cms.typography.headingColor || "#fff",
                      fontFamily:
                        cms.typography.headingFont || "Playfair Display",
                      fontSize: `${Math.min(
                        cms.typography.headingSize ?? 64,
                        52
                      )}px`,
                      fontWeight:
                        cms.typography.headingWeight || 500,
                    }}
                  >
                    Style that feels like you.
                  </h3>

                  <p
                    style={{
                      color:
                        cms.typography.subtitleColor || "#fff",
                    }}
                  >
                    Everyday essentials. Thoughtfully selected.
                  </p>

                  <span
                    style={{
                      background:
                        cms.appearance.primaryButtonBackground || "#fff",
                      color:
                        cms.appearance.primaryButtonText || "#24231f",
                      borderColor:
                        cms.appearance.primaryButtonBorder || "#fff",
                    }}
                  >
                    SHOP WOMEN
                  </span>
                </div>
              </div>
            </>
          )}

          {/* ================= TYPOGRAPHY ================= */}

          {activeTab === "typography" && (
            <>
              <div className="cms-section-title">
                <span>06 / DESIGN</span>
                <h2>Hero typography</h2>
                <p>
                  Control the hero heading and subtitle appearance
                  on your customer homepage.
                </p>
              </div>

              <div className="cms-fields">
                <TypographySelect
                  label="Heading font family"
                  value={
                    cms.typography.headingFont || "Playfair Display"
                  }
                  onChange={(v) =>
                    updateTypography("headingFont", v)
                  }
                  options={[
                    {
                      value: "Playfair Display",
                      label: "Playfair Display — Elegant",
                    },
                    {
                      value: "DM Sans",
                      label: "DM Sans — Modern",
                    },
                    {
                      value: "Montserrat",
                      label: "Montserrat — Minimal",
                    },
                    {
                      value: "Cormorant Garamond",
                      label: "Cormorant Garamond — Luxury",
                    },
                    {
                      value: "Lora",
                      label: "Lora — Classic",
                    },
                    {
                      value: "Georgia",
                      label: "Georgia — Serif",
                    },
                    {
                      value: "Arial",
                      label: "Arial — Clean",
                    },
                  ]}
                />

                <TypographyRange
                  label="Heading font size"
                  value={cms.typography.headingSize ?? 64}
                  min={32}
                  max={100}
                  onChange={(v) =>
                    updateTypography("headingSize", v)
                  }
                />

                <TypographySelect
                  label="Heading font weight"
                  value={cms.typography.headingWeight || "500"}
                  onChange={(v) =>
                    updateTypography("headingWeight", v)
                  }
                  options={[
                    { value: "300", label: "Light" },
                    { value: "400", label: "Regular" },
                    { value: "500", label: "Medium" },
                    { value: "600", label: "Semi-bold" },
                    { value: "700", label: "Bold" },
                  ]}
                />

                <TypographyColor
                  label="Heading color"
                  value={cms.typography.headingColor || "#ffffff"}
                  onChange={(v) =>
                    updateTypography("headingColor", v)
                  }
                />

                <TypographySelect
                  label="Subtitle font family"
                  value={cms.typography.subtitleFont || "DM Sans"}
                  onChange={(v) =>
                    updateTypography("subtitleFont", v)
                  }
                  options={[
                    { value: "DM Sans", label: "DM Sans" },
                    {
                      value: "Playfair Display",
                      label: "Playfair Display",
                    },
                    { value: "Montserrat", label: "Montserrat" },
                    { value: "Lora", label: "Lora" },
                    { value: "Arial", label: "Arial" },
                  ]}
                />

                <TypographyRange
                  label="Subtitle font size"
                  value={cms.typography.subtitleSize ?? 15}
                  min={12}
                  max={30}
                  onChange={(v) =>
                    updateTypography("subtitleSize", v)
                  }
                />

                <TypographyColor
                  label="Subtitle color"
                  value={cms.typography.subtitleColor || "#ffffff"}
                  onChange={(v) =>
                    updateTypography("subtitleColor", v)
                  }
                />

                <TypographySelect
                  label="Text alignment"
                  value={cms.typography.alignment || "left"}
                  onChange={(v) =>
                    updateTypography("alignment", v)
                  }
                  options={[
                    { value: "left", label: "Left" },
                    { value: "center", label: "Center" },
                    { value: "right", label: "Right" },
                  ]}
                />

                <TypographyRange
                  label="Heading letter spacing"
                  value={cms.typography.letterSpacing ?? 0}
                  min={-2}
                  max={8}
                  suffix="px"
                  onChange={(v) =>
                    updateTypography("letterSpacing", v)
                  }
                />
              </div>

              <div
                className="cms-typography-preview"
                style={{
                  textAlign: cms.typography.alignment || "left",
                  color: cms.typography.headingColor || "#fff",
                }}
              >
                <span>Varahaa Boutique & Fancy TYPOGRAPHY PREVIEW</span>

                <h2
                  style={{
                    fontFamily:
                      cms.typography.headingFont || "Playfair Display",
                    fontSize: `${cms.typography.headingSize ?? 64}px`,
                    fontWeight:
                      cms.typography.headingWeight || 500,
                    letterSpacing: `${
                      cms.typography.letterSpacing ?? 0
                    }px`,
                  }}
                >
                  Style that feels like you.
                </h2>

                <p
                  style={{
                    fontFamily:
                      cms.typography.subtitleFont || "DM Sans",
                    fontSize: `${
                      cms.typography.subtitleSize ?? 15
                    }px`,
                    color:
                      cms.typography.subtitleColor || "#fff",
                  }}
                >
                  Everyday essentials. Thoughtfully selected.
                </p>
              </div>

              <p className="cms-helper">
                Save changes to apply your typography settings
                to the published customer homepage.
              </p>
            </>
          )}

          {/* ================= HOMEPAGE SECTIONS ================= */}

          {activeTab === "sections" && (
            <>
              <div className="cms-section-title">
                <span>05 / LAYOUT</span>
                <h2>Homepage sections</h2>
                <p>
                  Choose which homepage sections are visible
                  and change their display order.
                </p>
              </div>

              <div className="cms-section-list">
                {cms.sections.map((section, index) => (
                  <div
                    className="cms-section-row"
                    key={section.id}
                  >
                    <div className="cms-section-row-name">
                      <span className="cms-section-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <b>{section.label}</b>

                        <small>
                          {section.enabled
                            ? "Visible on storefront"
                            : "Hidden from storefront"}
                        </small>
                      </div>
                    </div>

                    <div className="cms-section-row-actions">
                      <button
                        type="button"
                        aria-label="Move section up"
                        disabled={index === 0}
                        onClick={() =>
                          moveSection(index, -1)
                        }
                      >
                        <ArrowUp size={16} />
                      </button>

                      <button
                        type="button"
                        aria-label="Move section down"
                        disabled={
                          index === cms.sections.length - 1
                        }
                        onClick={() =>
                          moveSection(index, 1)
                        }
                      >
                        <ArrowDown size={16} />
                      </button>

                      <button
                        type="button"
                        className={
                          section.enabled ? "cms-visible" : ""
                        }
                        onClick={() =>
                          toggleSection(section.id)
                        }
                      >
                        {section.enabled ? (
                          <Eye size={16} />
                        ) : (
                          <EyeOff size={16} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="cms-helper">
                Section order and visibility are applied after
                you save. The storefront must read these settings
                to reflect the selected order.
              </p>
            </>
          )}
        </div>
      </div>

      {/* SAVE MESSAGE */}

      {savedMessage && (
        <div
          className={`cms-save-message ${
            savedMessage.startsWith("Could") ? "error" : ""
          }`}
        >
          {savedMessage}
        </div>
      )}

      {/* BOTTOM SAVE */}

      <div className="cms-bottom-save">
        <span>
          Remember to save your changes before leaving this page.
        </span>

        <button
          type="submit"
          className="admin-primary"
        >
          <Save size={15} />
          Save homepage
        </button>
      </div>
    </form>
  );
}
