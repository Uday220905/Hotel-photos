/**
 * Hotel Photo Catalogue Client Script
 * Uses relative base paths (../) so every page, asset, photo, and WhatsApp
 * share link works cleanly on GitHub Pages subpaths, custom domains, and
 * other static hosts.
 */
(function () {
  "use strict";

  const config = window.HOTEL_CONFIG;
  const manifest = window.PHOTO_MANIFEST || {};
  const pageId = document.body.dataset.page || "rooms";
  const BASE = document.body.dataset.base || "../";

  const ICONS = {
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    expand:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevronLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.24-6.2-3.51-8.42Zm-8.46 18.36h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7.01c0 5.46-4.44 9.87-9.93 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>'
  };

  /* Exact user-specified category order */
  const ROOM_ORDER = ["standard", "premium", "family", "deluxe"];
  const ALL_ORDER = ["standard", "premium", "family", "deluxe", "property"];

  const NAV_ITEMS = [
    { id: "rooms", label: "Rooms", rel: "rooms/" },
    { id: "standard", label: "Standard", rel: "standard/" },
    { id: "premium", label: "Premium", rel: "premium/" },
    { id: "family", label: "Family", rel: "family/" },
    { id: "deluxe", label: "Deluxe", rel: "deluxe/" },
    { id: "property", label: "Property", rel: "property/" }
  ];

  function resolvePath(rel) {
    if (!rel) return "";
    if (/^https?:\/\//i.test(rel) || rel.startsWith("data:")) return rel;
    return BASE + rel.replace(/^\/+/, "");
  }

  function displaySlug(rel) {
    return "/" + rel.replace(/^\/+|\/+$/g, "");
  }

  function getCategoryPhotos(slug) {
    const list = Array.isArray(manifest[slug]) ? manifest[slug] : [];
    return list.map((item, idx) => {
      if (typeof item === "string") {
        return {
          src: resolvePath("photos/" + slug + "/" + item),
          caption: labelFromFilename(item),
          orientation: "landscape"
        };
      }
      return {
        src: item.src ? resolvePath(item.src) : resolvePath("photos/" + slug + "/" + item.file),
        caption: item.caption || labelFromFilename(item.file || item.src || "Photo " + (idx + 1)),
        orientation: item.orientation || "landscape",
        groupLabel: item.groupLabel || ""
      };
    });
  }

  function getAllRoomPhotosFlat() {
    const combined = [];
    ROOM_ORDER.forEach((slug) => {
      const cat = config.categories[slug];
      getCategoryPhotos(slug).forEach((p) => {
        combined.push({
          src: p.src,
          caption: `${cat.title} — ${p.caption}`,
          shortCaption: p.caption,
          orientation: p.orientation,
          category: slug
        });
      });
    });
    return combined;
  }

  function labelFromFilename(filename) {
    const clean = filename
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "")
      .replace(/^\d+[-_\s]*/, "")
      .replace(/[-_]+/g, " ")
      .trim();
    if (!clean) return "Photograph";
    return clean.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function absoluteUrl(rel) {
    try {
      return new URL(resolvePath(rel), window.location.href).href;
    } catch (e) {
      return resolvePath(rel);
    }
  }

  function buildWhatsAppLink(title, rel) {
    const intro = (config && config.whatsappIntro) || "Here are the photographs of";
    const hotel = (config && config.hotelName) || "our hotel";
    const url = absoluteUrl(rel);
    const message = `${intro} ${title} at ${hotel}:\n${url}`;
    return "https://wa.me/?text=" + encodeURIComponent(message);
  }

  function photoCountText(count) {
    return count === 1 ? "1 Photograph" : count + " Photographs";
  }

  function padIndex(n) {
    return String(n).padStart(2, "0");
  }

  /* Toast Notification */
  let toastTimer = null;
  function showToast(text) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2400);
  }

  async function copyUrl(rel, label) {
    const full = absoluteUrl(rel);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(full);
      } else {
        const input = document.createElement("textarea");
        input.value = full;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      showToast(label ? `${label} link copied` : "Link copied to clipboard");
    } catch (e) {
      showToast(full);
    }
  }

  /* Auto-adjust portrait vs landscape cards if user swaps photos manually */
  function attachOrientationCheck(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".photo-card img").forEach((img) => {
      const update = () => {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const card = img.closest(".photo-card");
        if (!card) return;
        card.classList.toggle("photo-card--portrait", img.naturalHeight > img.naturalWidth);
      };
      if (img.complete) update();
      else img.addEventListener("load", update, { once: true });
    });
  }

  /* Render Header & Mobile Drawer */
  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header || !config) return;

    const navLinks = NAV_ITEMS.map(
      (item) =>
        `<a class="nav-link${item.id === pageId ? " is-active" : ""}" href="${resolvePath(item.rel)}">${item.label}</a>`
    ).join("");

    header.className = "site-header";
    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="${resolvePath("rooms/")}" aria-label="${config.hotelName} Home">
          <img class="brand-logo" src="${resolvePath(config.logoPath)}" alt="${config.hotelName} Logo" width="38" height="38" />
          <span class="brand-text">
            <span class="brand-name">${config.hotelName}</span>
            <span class="brand-tagline">${config.hotelTagline}</span>
          </span>
        </a>
        <nav class="main-nav" aria-label="Primary navigation">
          ${navLinks}
        </nav>
        <button class="menu-toggle" type="button" id="menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          ${ICONS.menu}
        </button>
      </div>
    `;

    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      drawer.setAttribute("aria-hidden", "true");
      document.body.appendChild(drawer);
    }

    drawer.innerHTML = `
      <nav class="mobile-nav-list" aria-label="Mobile navigation">
        ${NAV_ITEMS.map(
          (item, i) => `
          <a class="mobile-nav-link${item.id === pageId ? " is-active" : ""}" href="${resolvePath(item.rel)}">
            <span>${item.label === "Rooms" ? "All Rooms" : item.label === "Property" ? "Property Gallery" : item.label + " Room"}</span>
            <span class="idx">${padIndex(i + 1)}</span>
          </a>
        `
        ).join("")}
      </nav>
      <div class="mobile-drawer-footer">
        ${config.hotelName} &mdash; ${config.hotelTagline}
      </div>
    `;

    const toggle = document.getElementById("menu-toggle");
    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open ? ICONS.close : ICONS.menu;
      document.body.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", () => {
      setDrawer(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });

    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );
  }

  /* Render Footer */
  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer || !config) return;

    const year = new Date().getFullYear();
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-top">
          <div>
            <img src="${resolvePath(config.logoPath)}" alt="" width="40" height="40" style="filter: brightness(1.45) saturate(0.75);" />
            <h2 class="footer-brand-name">${config.hotelName}</h2>
            <p class="footer-brand-tagline">${config.hotelTagline}</p>
            <p class="footer-note">${config.footerNote}</p>
          </div>
          <div>
            <h3 class="footer-heading">Room Categories</h3>
            <ul class="footer-links">
              ${ROOM_ORDER.map((slug) => {
                const cat = config.categories[slug];
                return `<li><a href="${resolvePath(cat.url)}">${cat.title}</a></li>`;
              }).join("")}
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Explore</h3>
            <ul class="footer-links">
              <li><a href="${resolvePath("rooms/")}">All Rooms Overview</a></li>
              <li><a href="${resolvePath("property/")}">Property Gallery</a></li>
              <li><a href="${buildWhatsAppLink("the Hotel Photo Catalogue", "rooms/")}" target="_blank" rel="noopener noreferrer">Share Catalogue on WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${year} ${config.hotelName} &middot; ${config.location || ""}</span>
          <span>Designed for effortless sharing on WhatsApp.</span>
        </div>
      </div>
    `;
  }

  /* Main Page (/rooms/) */
  function renderRoomsPage() {
    const propertyPhotos = getCategoryPhotos("property");
    const heroImg = document.getElementById("hero-cover-img");
    if (heroImg) {
      heroImg.src =
        (propertyPhotos[0] && propertyPhotos[0].src) ||
        resolvePath(config.heroCover || config.categories.standard.cover);
    }

    const heroShareBtn = document.getElementById("hero-whatsapp-btn");
    if (heroShareBtn) {
      heroShareBtn.href = buildWhatsAppLink("our Rooms & Property", "rooms/");
    }

    const categoryGrid = document.getElementById("category-grid");
    if (categoryGrid) {
      categoryGrid.innerHTML = ROOM_ORDER.map((slug, idx) => {
        const cat = config.categories[slug];
        const photos = getCategoryPhotos(slug);
        const cover = cat.cover ? resolvePath(cat.cover) : photos[0] ? photos[0].src : "";
        const href = resolvePath(cat.url);
        const waUrl = buildWhatsAppLink(cat.title, cat.url);

        return `
          <article class="room-card reveal">
            <a class="room-card-media" href="${href}" aria-label="View ${cat.title} photo gallery">
              <img src="${cover}" alt="${cat.title} at ${config.hotelName}" loading="${idx < 2 ? "eager" : "lazy"}" />
              <span class="room-card-badge">${photoCountText(photos.length)}</span>
            </a>
            <div class="room-card-body">
              <div class="room-card-meta">
                <span>Category ${padIndex(idx + 1)}</span>
                <span>${displaySlug(cat.url)}</span>
              </div>
              <h3 class="room-card-title"><a href="${href}">${cat.title}</a></h3>
              <p class="room-card-subtitle">${cat.subtitle}</p>
              <div class="room-card-footer">
                <a class="card-link" href="${href}">
                  View Gallery ${ICONS.arrowRight}
                </a>
                <div class="card-share-group">
                  <button class="btn-ghost-icon" type="button" data-copy-url="${cat.url}" data-copy-label="${cat.title}" title="Copy ${cat.title} link" aria-label="Copy ${cat.title} link">
                    ${ICONS.link}
                  </button>
                  <a class="btn-ghost-icon btn-ghost-icon--wa" href="${waUrl}" target="_blank" rel="noopener noreferrer" title="Share ${cat.title} on WhatsApp" aria-label="Share ${cat.title} on WhatsApp">
                    ${ICONS.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    const mosaic = document.getElementById("property-mosaic");
    if (mosaic) {
      let preview = [];
      if (propertyPhotos.length > 0) {
        preview = propertyPhotos.slice(0, 5);
      } else {
        const picks = [
          { slug: "standard", file: "01-exterior-garden-entrance.jpg", label: "Standard · Garden Entrance" },
          { slug: "premium", file: "04-private-balcony-view.jpg", label: "Premium · Balcony View" },
          { slug: "family", file: "04-spacious-family-suite.jpg", label: "Family · Two Double Beds" },
          { slug: "deluxe", file: "02-bedroom-and-sitting.jpg", label: "Deluxe · Bedroom & Sitting" },
          { slug: "premium", file: "01-mountain-view-bedroom.jpg", label: "Premium · Mountain View" }
        ];
        picks.forEach((pick) => {
          const match = getCategoryPhotos(pick.slug).find((p) => p.src.endsWith("/" + pick.file));
          if (match) {
            preview.push({ src: match.src, caption: pick.label, orientation: match.orientation });
          }
        });
      }

      if (preview.length > 0) {
        mosaic.innerHTML = preview
          .map((photo, idx) => {
            const spanClass =
              idx === 0
                ? "mosaic-item--lead"
                : idx === 1
                  ? "mosaic-item--side"
                  : "mosaic-item--third";
            return `
              <button type="button" class="mosaic-item ${spanClass} reveal" data-lightbox-index="${idx}" aria-label="View ${photo.caption} in full screen">
                <img src="${photo.src}" alt="${photo.caption} — ${config.hotelName}" loading="lazy" />
                <span class="mosaic-caption">
                  <span>${photo.caption}</span>
                  ${ICONS.expand}
                </span>
              </button>
            `;
          })
          .join("");

        setupLightbox(preview, "Property Highlights");
        mosaic.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
          btn.addEventListener("click", () => {
            openLightbox(Number(btn.dataset.lightboxIndex));
          });
        });
      }
    }

    const propWaBtn = document.getElementById("property-whatsapp-btn");
    if (propWaBtn) {
      propWaBtn.href = buildWhatsAppLink("the Property Gallery", "property/");
    }
  }

  /* Render Individual Photo Card HTML */
  function buildPhotoCardHtml(photo, idx, total, categoryTitle, lightboxIdx, allowFeatured) {
    const isPortrait = photo.orientation === "portrait";
    const featured = allowFeatured && idx === 0 && total % 2 === 1;
    return `
      <figure class="photo-card${featured ? " photo-card--featured" : ""}${isPortrait ? " photo-card--portrait" : ""} reveal">
        <button type="button" class="photo-trigger" data-lightbox-index="${lightboxIdx}" aria-label="Open ${photo.caption} full screen">
          <img src="${photo.src}" alt="${categoryTitle} — ${photo.caption}" loading="${idx < 2 ? "eager" : "lazy"}" />
          <span class="photo-expand-badge" aria-hidden="true">${ICONS.expand}</span>
        </button>
        <figcaption class="photo-meta">
          <span class="photo-caption">${photo.shortCaption || photo.caption}</span>
          <span class="photo-index">${padIndex(idx + 1)} / ${padIndex(total)}</span>
        </figcaption>
      </figure>
    `;
  }

  /* Individual Category Page */
  function renderCategoryPage(slug) {
    const cat = config.categories[slug];
    if (!cat) return;

    const catIndex = ROOM_ORDER.indexOf(slug);
    const pills = document.getElementById("category-pills");
    if (pills) {
      pills.innerHTML = ALL_ORDER.map((key) => {
        const item = config.categories[key];
        return `<a class="pill${key === slug ? " is-active" : ""}" href="${resolvePath(item.url)}">${item.shortLabel}</a>`;
      }).join("");
    }

    const eyebrow = document.getElementById("gallery-eyebrow");
    if (eyebrow) {
      eyebrow.textContent =
        slug === "property" ? "Complete Hotel Gallery" : `Room Category · ${padIndex(catIndex + 1)}`;
    }

    const titleEl = document.getElementById("gallery-title");
    if (titleEl) titleEl.textContent = cat.title;

    const descEl = document.getElementById("gallery-description");
    if (descEl) descEl.textContent = cat.description;

    const highlightsEl = document.getElementById("gallery-highlights");
    if (highlightsEl && Array.isArray(cat.highlights)) {
      highlightsEl.innerHTML = cat.highlights.map((h) => `<li>${h}</li>`).join("");
    }

    const waBtn = document.getElementById("gallery-whatsapp-btn");
    if (waBtn) {
      waBtn.href = buildWhatsAppLink(cat.title, cat.url);
    }

    const copyBtn = document.getElementById("gallery-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyUrl(cat.url, cat.title));
    }

    const grid = document.getElementById("gallery-grid");
    const countEl = document.getElementById("gallery-count-text");
    const directPhotos = getCategoryPhotos(slug);

    if (slug === "property" && directPhotos.length === 0) {
      const flatPhotos = getAllRoomPhotosFlat();
      if (countEl) {
        countEl.textContent = `${photoCountText(flatPhotos.length)} grouped by category · Tap any image for full-screen view`;
      }
      if (grid) {
        grid.className = "property-groups-wrap";
        let cursor = 0;
        grid.innerHTML = ROOM_ORDER.map((rSlug) => {
          const rCat = config.categories[rSlug];
          const rPhotos = getCategoryPhotos(rSlug);
          if (!rPhotos.length) return "";
          const cardsHtml = rPhotos
            .map((p, idx) => {
              const html = buildPhotoCardHtml(p, idx, rPhotos.length, rCat.title, cursor, false);
              cursor++;
              return html;
            })
            .join("");
          return `
            <div class="property-group">
              <div class="property-group-header">
                <h2 class="property-group-title">${rCat.title}</h2>
                <a class="property-group-link" href="${resolvePath(rCat.url)}">
                  Open ${rCat.shortLabel} Link ${ICONS.arrowRight}
                </a>
              </div>
              <div class="gallery-grid">
                ${cardsHtml}
              </div>
            </div>
          `;
        }).join("");

        setupLightbox(flatPhotos, "Property Gallery");
        grid.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
          btn.addEventListener("click", () => {
            openLightbox(Number(btn.dataset.lightboxIndex));
          });
        });
        attachOrientationCheck(grid);
      }
    } else {
      if (countEl) {
        countEl.textContent = `${photoCountText(directPhotos.length)} · Tap any image for full-screen view`;
      }
      if (grid) {
        if (directPhotos.length === 0) {
          grid.innerHTML = `
            <div class="empty-gallery">
              <p>No photographs found in <code>photos/${slug}/</code> yet. Add images and run <code>Update-Photos.bat</code>.</p>
            </div>
          `;
        } else {
          grid.innerHTML = directPhotos
            .map((photo, idx) =>
              buildPhotoCardHtml(photo, idx, directPhotos.length, cat.title, idx, true)
            )
            .join("");

          setupLightbox(directPhotos, cat.title);
          grid.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
            btn.addEventListener("click", () => {
              openLightbox(Number(btn.dataset.lightboxIndex));
            });
          });
          attachOrientationCheck(grid);
        }
      }
    }

    const otherGrid = document.getElementById("other-categories-grid");
    if (otherGrid) {
      const others = ALL_ORDER.filter((k) => k !== slug);
      otherGrid.innerHTML = others
        .map((key) => {
          const item = config.categories[key];
          const itemPhotos = getCategoryPhotos(key);
          const cover = item.cover ? resolvePath(item.cover) : itemPhotos[0] ? itemPhotos[0].src : "";
          return `
            <a class="mini-card reveal" href="${resolvePath(item.url)}">
              <div class="mini-card-img">
                <img src="${cover}" alt="${item.title}" loading="lazy" />
              </div>
              <div class="mini-card-body">
                <span class="mini-card-title">${item.shortLabel === "Property" ? "Property" : item.title}</span>
                <span class="mini-card-arrow">${ICONS.arrowRight}</span>
              </div>
            </a>
          `;
        })
        .join("");
    }
  }

  /* Full-Screen Lightbox */
  let lightboxState = {
    photos: [],
    title: "",
    index: 0,
    zoomed: false,
    lastFocus: null
  };

  function setupLightbox(photos, title) {
    lightboxState.photos = photos;
    lightboxState.title = title;

    if (document.getElementById("lightbox")) return;

    const lb = document.createElement("div");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-hidden", "true");
    lb.setAttribute("aria-label", "Full-screen photograph viewer");
    lb.innerHTML = `
      <div class="lightbox-header">
        <div class="lightbox-info">
          <span class="lightbox-counter" id="lb-counter"></span>
          <span class="lightbox-title" id="lb-title"></span>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="lb-btn" id="lb-close" aria-label="Close full-screen viewer">
            ${ICONS.close}
          </button>
        </div>
      </div>
      <div class="lightbox-stage" id="lb-stage">
        <button type="button" class="lb-nav lb-nav--prev" id="lb-prev" aria-label="Previous photograph">
          ${ICONS.chevronLeft}
        </button>
        <div class="lightbox-img-wrap">
          <img class="lightbox-img" id="lb-img" alt="" />
        </div>
        <button type="button" class="lb-nav lb-nav--next" id="lb-next" aria-label="Next photograph">
          ${ICONS.chevronRight}
        </button>
      </div>
      <div class="lightbox-thumbs" id="lb-thumbs" aria-label="Photo thumbnails"></div>
    `;
    document.body.appendChild(lb);

    const imgEl = document.getElementById("lb-img");
    document.getElementById("lb-close").addEventListener("click", closeLightbox);
    document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

    imgEl.addEventListener("click", () => {
      lightboxState.zoomed = !lightboxState.zoomed;
      imgEl.classList.toggle("is-zoomed", lightboxState.zoomed);
    });

    document.getElementById("lb-stage").addEventListener("click", (e) => {
      if (e.target.id === "lb-stage" || e.target.classList.contains("lightbox-img-wrap")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
    });

    let touchStartX = 0;
    let touchStartY = 0;
    const stage = document.getElementById("lb-stage");
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (lightboxState.zoomed || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  function updateLightboxView() {
    const photos = lightboxState.photos;
    if (!photos.length) return;
    const photo = photos[lightboxState.index];
    const imgEl = document.getElementById("lb-img");
    const counter = document.getElementById("lb-counter");
    const title = document.getElementById("lb-title");
    const thumbs = document.getElementById("lb-thumbs");

    lightboxState.zoomed = false;
    imgEl.classList.remove("is-zoomed");
    imgEl.classList.add("is-switching");

    const nextSrc = photo.src;
    const preload = new Image();
    preload.onload = () => {
      imgEl.src = nextSrc;
      imgEl.alt = `${lightboxState.title} — ${photo.caption}`;
      imgEl.classList.remove("is-switching");
    };
    preload.onerror = () => {
      imgEl.src = nextSrc;
      imgEl.classList.remove("is-switching");
    };
    preload.src = nextSrc;

    counter.textContent = `${lightboxState.title}  ·  ${lightboxState.index + 1} of ${photos.length}`;
    title.textContent = photo.caption;

    thumbs.innerHTML = photos
      .map(
        (p, i) => `
        <button type="button" class="lb-thumb${i === lightboxState.index ? " is-active" : ""}" data-thumb-index="${i}" aria-label="View ${p.caption}">
          <img src="${p.src}" alt="" />
        </button>
      `
      )
      .join("");

    thumbs.querySelectorAll("[data-thumb-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lightboxState.index = Number(btn.dataset.thumbIndex);
        updateLightboxView();
      });
    });

    const activeThumb = thumbs.querySelector(".lb-thumb.is-active");
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function openLightbox(index) {
    const lb = document.getElementById("lightbox");
    if (!lb || !lightboxState.photos.length) return;
    lightboxState.lastFocus = document.activeElement;
    lightboxState.index = Math.max(0, Math.min(index, lightboxState.photos.length - 1));
    updateLightboxView();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    document.getElementById("lb-close").focus();
  }

  function stepLightbox(delta) {
    const len = lightboxState.photos.length;
    if (!len) return;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    updateLightboxView();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxState.zoomed = false;
    if (lightboxState.lastFocus && typeof lightboxState.lastFocus.focus === "function") {
      lightboxState.lastFocus.focus();
    }
  }

  function bindCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-url]");
      if (!btn) return;
      copyUrl(btn.dataset.copyUrl, btn.dataset.copyLabel);
    });
  }

  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* Boot */
  renderHeader();
  if (pageId === "rooms") {
    renderRoomsPage();
  } else if (config && config.categories && config.categories[pageId]) {
    renderCategoryPage(pageId);
  }
  renderFooter();
  bindCopyButtons();
  initReveal();
})();
