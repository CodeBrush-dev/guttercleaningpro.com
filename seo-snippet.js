// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.guttercleaningpro.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.guttercleaningpro.com/","title_tag":"Online Gutter Cleaning Tools | Hanover-Dunham Co.","meta_description":"Online gutter cleaning tools and gutter cleaning equipment for 1–3 story gutters. Affordable gutter tools shipped from Bloomingdale, GA."},{"page_url":"https://www.guttercleaningpro.com/testimonies","title_tag":"Gutter Cleaning Equipment Shop | Hanover-Dunham","meta_description":"Shop gutter cleaning equipment, window washing kits, and affordable gutter tools for 1–3 story homes and businesses. Order online and ship nationwide."},{"page_url":"https://www.guttercleaningpro.com/about-us","title_tag":"Gutter Cleaning Equipment Experts | Hanover-Dunham","meta_description":"Veteran-owned Hanover-Dunham designs durable gutter cleaning equipment and tools used worldwide. Learn our story and why our tools last a lifetime."},{"page_url":"https://www.guttercleaningpro.com/gutter-cleaning","title_tag":"Gutter Cleaning Bloomingdale Tools | Hanover-Dunham","meta_description":"Skip risky ladders with gutter cleaning Bloomingdale tools. Ground-based gutter cleaning equipment for 1–3 story homes, schools, and businesses."},{"page_url":"https://www.guttercleaningpro.com/leaf-cleaning","title_tag":"Leaf Cleaning Bloomingdale Gutter Tools | Hanover-Dunham","meta_description":"Leaf cleaning Bloomingdale gutter tools that clear debris, de-ice gutters, and even wash windows from the ground. Shop our online gutter cleaning kit."},{"page_url":"https://www.guttercleaningpro.com/online-gutter-cleaning-tools","title_tag":"Online Gutter Cleaning Tools | Hanover-Dunham Co.","meta_description":"Shop online gutter cleaning tools for 1–3 story gutters. Versatile gutter cleaning equipment that replaces costly gutter cleaning services."},{"page_url":"https://www.guttercleaningpro.com/gutter-equipment","title_tag":"Gutter Maintenance Tools & Equipment | Hanover-Dunham","meta_description":"Gutter maintenance tools that flush gutters and clean through guards and filters. Affordable gutter tools for safer, faster cleaning from the ground."},{"page_url":"https://www.guttercleaningpro.com/online-gutter-tools","title_tag":"Online Gutter Tools & Equipment | Hanover-Dunham","meta_description":"Online gutter tools that clean, flush, and de-ice gutters while washing windows and watering gardens. Multi-use gutter cleaning equipment for all seasons."},{"page_url":"https://www.guttercleaningpro.com/window-washing","title_tag":"Window Washing Bloomingdale Tools | Hanover-Dunham","meta_description":"Window washing Bloomingdale tools integrated with gutter cleaning equipment. Clean windows up to 3 stories high safely from the ground."}],"keywords":["Gutter Cleaning Bloomingdale","Bloomingdale Gutter Tools","Gutter Cleaning Equipment","Online Gutter Cleaning","Gutter Cleaning Tools Near Me","Leaf Cleaning Bloomingdale","Window Washing Bloomingdale","Gutter Cleaning Services","Gutter Maintenance Tools","Affordable Gutter Tools"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://www.guttercleaningpro.com/#store",
  "name": "Hanover-Dunham Co. LLC",
  "url": "https://www.guttercleaningpro.com/",
  "description": "Hanover-Dunham Co. LLC (GutterCleaningPro.com) designs and sells USA-made, patented gutter cleaning tools and accessories for 1, 2, and 3 story buildings, helping homeowners, schools, churches, and businesses safely clean gutters, remove leaves and ice, and wash windows from the ground.",
  "image": [
    "https://static.wixstatic.com/media/f366b4_638403e457a94efa9ae5ec1d2d0aad6d%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/f366b4_638403e457a94efa9ae5ec1d2d0aad6d%7Emv2.jpg",
    "https://static.wixstatic.com/media/f366b4_9dd20fe924524be48981e65dc2103aeb%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/f366b4_9dd20fe924524be48981e65dc2103aeb%7Emv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/f366b4_638403e457a94efa9ae5ec1d2d0aad6d%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/f366b4_638403e457a94efa9ae5ec1d2d0aad6d%7Emv2.jpg",
  "telephone": "+1-912-346-1396",
  "email": "jfischer9911@yahoo.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bloomingdale",
    "addressRegion": "GA",
    "postalCode": "31302",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "United States"
    },
    {
      "@type": "Country",
      "name": "Canada"
    },
    {
      "@type": "Country",
      "name": "Ireland"
    },
    {
      "@type": "Country",
      "name": "Finland"
    },
    {
      "@type": "Continent",
      "name": "Europe"
    }
  ],
  "foundingDate": "1996",
  "slogan": "Online Gutter Tools",
  "isAccessibleForFree": false,
  "paymentAccepted": [
    "Credit Card",
    "Debit Card"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Gutter Cleaning Tools and Accessories",
    "itemListElement": [
      {
        "@type": "Product",
        "name": "3-2 Story with 1 Story Gutter Cleaning Tool",
        "category": "Gutter cleaning tools",
        "offers": {
          "@type": "Offer",
          "price": "159.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "Air Compressor Bushing",
        "category": "Gutter tool accessories",
        "offers": {
          "@type": "Offer",
          "price": "12.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "Window Washing Kit",
        "category": "Window washing tools",
        "offers": {
          "@type": "Offer",
          "price": "17.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "Air Compressor Kit",
        "category": "Gutter tool accessories",
        "offers": {
          "@type": "Offer",
          "price": "25.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "Pool Pole Retrofit Kit (20 feet)",
        "category": "Gutter tool accessories",
        "offers": {
          "@type": "Offer",
          "price": "40.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "1 Story Bailey Pro Gutter Cleaning Tool",
        "category": "Gutter cleaning tools",
        "offers": {
          "@type": "Offer",
          "price": "67.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "Replacement Rake",
        "category": "Gutter tool accessories",
        "offers": {
          "@type": "Offer",
          "price": "19.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "1-2 Story Gutter Cleaning Tool",
        "category": "Gutter cleaning tools",
        "offers": {
          "@type": "Offer",
          "price": "84.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      },
      {
        "@type": "Product",
        "name": "1-2-3 Story Gutter Cleaning Tool",
        "category": "Gutter cleaning tools",
        "offers": {
          "@type": "Offer",
          "price": "109.95",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://www.guttercleaningpro.com/testimonies"
        }
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Gutter Cleaning Tools 2026 Sale",
      "description": "2026 sale on 1, 1-2, 2-3, and 3-2 story gutter cleaning tools and accessories. Tools and accessories 20% off with promo code SAVE 20.",
      "url": "https://www.guttercleaningpro.com/",
      "eligibleRegion": {
        "@type": "Country",
        "name": "United States"
      }
    }
  ],
  "sameAs": [
    "https://www.guttercleaningpro.com/"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
