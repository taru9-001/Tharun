/* ============================================================
   Tharun — Personal Website Scripts
   1. Tab-title Page Visibility interaction
   2. Live IST clock (Asia/Kolkata)
   3. Photography gallery data, filtering, and lightbox viewer
   ============================================================ */

(function () {
  "use strict";

  // ----------------------------------------------------------
  // 1. Browser Tab Title Interaction (Page Visibility API)
  // ----------------------------------------------------------
  const ORIGINAL_TITLE = "Tharun";
  const AWAY_TITLE = "come back :(";
  const RETURN_TITLE = "Welcome Back Mate :)";
  let returnTitleTimer = null;

  document.title = ORIGINAL_TITLE;

  document.addEventListener("visibilitychange", () => {
    if (returnTitleTimer !== null) {
      clearTimeout(returnTitleTimer);
      returnTitleTimer = null;
    }

    if (document.hidden) {
      document.title = AWAY_TITLE;
    } else {
      document.title = RETURN_TITLE;
      returnTitleTimer = setTimeout(() => {
        document.title = ORIGINAL_TITLE;
        returnTitleTimer = null;
      }, 2500);
    }
  });

  // ----------------------------------------------------------
  // 2. Live IST Clock & Copyright Year
  // ----------------------------------------------------------
  const clockEl = document.getElementById("ist-clock");
  const yearEl = document.getElementById("copy-year");

  function updateClock() {
    const now = new Date();
    if (clockEl) {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
        .format(now)
        .toLowerCase();
      clockEl.textContent = formatted + " ist (utc+5:30)";
    }
    if (yearEl) {
      const year = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
      }).format(now);
      yearEl.textContent = year;
    }
  }

  updateClock();
  setInterval(updateClock, 30000);

  // ----------------------------------------------------------
  // 2. Photography Gallery Data
  //    Replace placeholder entries with real images extracted
  //    from Tharun's PDF by setting `src` (e.g. "assets/photos/01.jpg")
  //    and updating optional `title` and `caption`.
  // ----------------------------------------------------------
  const PHOTOS = [
    {
      id: "casual-1",
      category: "casual",
      title: "casual placeholder 01",
      caption: "awaiting upload from tharun's photography pdf — everyday moments.",
      src: null,
      alt: "Placeholder slot for Casual Photography 01",
    },
    {
      id: "casual-2",
      category: "casual",
      title: "casual placeholder 02",
      caption: "awaiting upload from tharun's photography pdf — random photography.",
      src: null,
      alt: "Placeholder slot for Casual Photography 02",
    },
    {
      id: "nature-1",
      category: "nature",
      title: "nature placeholder 01",
      caption: "awaiting upload from tharun's photography pdf — plants, animals & outdoors.",
      src: null,
      alt: "Placeholder slot for Nature Photography 01",
    },
    {
      id: "nature-2",
      category: "nature",
      title: "nature placeholder 02",
      caption: "awaiting upload from tharun's photography pdf — nature scenes.",
      src: null,
      alt: "Placeholder slot for Nature Photography 02",
    },
    {
      id: "landscape-1",
      category: "landscape",
      title: "landscape placeholder 01",
      caption: "awaiting upload from tharun's photography pdf — scenery & locations.",
      src: null,
      alt: "Placeholder slot for Landscape Photography 01",
    },
    {
      id: "landscape-2",
      category: "landscape",
      title: "landscape placeholder 02",
      caption: "awaiting upload from tharun's photography pdf — horizons & places.",
      src: null,
      alt: "Placeholder slot for Landscape Photography 02",
    },
    {
      id: "astro-1",
      category: "astrophotography",
      title: "astro placeholder 01",
      caption: "awaiting upload from tharun's photography pdf — night skies & stars.",
      src: null,
      alt: "Placeholder slot for Astrophotography 01",
    },
    {
      id: "astro-2",
      category: "astrophotography",
      title: "astro placeholder 02",
      caption: "awaiting upload from tharun's photography pdf — astronomical captures.",
      src: null,
      alt: "Placeholder slot for Astrophotography 02",
    },
  ];

  const CATEGORY_LABELS = {
    casual: "casual",
    nature: "nature",
    landscape: "landscape",
    astrophotography: "astrophotography",
  };

  function getCategoryIconSvg(category) {
    switch (category) {
      case "nature":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21V9"/><path d="M12 13c-4 0-6-3-6-7 4 0 6 3 6 7z"/><path d="M12 11c4 0 6-3 6-7-4 0-6 3-6 7z"/><path d="M8 21h8"/></svg>';
      case "landscape":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="18" height="16"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>';
      case "astrophotography":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/><path d="M16 4v3M14.5 5.5h3"/><path d="M20 8v2M19 9h2"/></svg>';
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h4l1.5-2h5L16 7h4v12H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
    }
  }

  const gridEl = document.getElementById("gallery-grid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

  let activeFilter = "all";
  let visiblePhotos = PHOTOS.slice();
  let currentIndex = 0;
  let lastFocusedEl = null;

  function renderGallery() {
    if (!gridEl) return;
    visiblePhotos =
      activeFilter === "all"
        ? PHOTOS.slice()
        : PHOTOS.filter((p) => p.category === activeFilter);

    gridEl.innerHTML = "";

    visiblePhotos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "photo-card";
      btn.setAttribute("aria-label", `Open ${photo.title} (${CATEGORY_LABELS[photo.category] || photo.category})`);

      const frame = document.createElement("div");
      frame.className = "photo-frame";

      const inner = document.createElement("div");
      inner.className = "photo-inner";

      if (photo.src) {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || photo.title || "";
        img.loading = "lazy";
        img.decoding = "async";
        img.className = "photo-img";
        inner.appendChild(img);
      } else {
        const tile = document.createElement("div");
        tile.className = "placeholder-tile";
        tile.innerHTML =
          getCategoryIconSvg(photo.category) +
          `<span class="placeholder-label">${photo.category}</span>` +
          '<span class="placeholder-sub">placeholder — awaiting pdf</span>';
        inner.appendChild(tile);
      }

      frame.appendChild(inner);
      btn.appendChild(frame);

      const meta = document.createElement("div");
      meta.className = "photo-meta";

      const title = document.createElement("span");
      title.className = "photo-title";
      title.textContent = photo.title || "untitled";

      const cat = document.createElement("span");
      cat.className = "photo-cat";
      cat.textContent = photo.src ? CATEGORY_LABELS[photo.category] || photo.category : "placeholder";

      meta.appendChild(title);
      meta.appendChild(cat);
      btn.appendChild(meta);

      btn.addEventListener("click", () => openLightbox(idx, btn));
      gridEl.appendChild(btn);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const selected = b === button;
        b.classList.toggle("is-active", selected);
        b.setAttribute("aria-selected", String(selected));
      });
      renderGallery();
    });
  });

  // ----------------------------------------------------------
  // 3. Lightbox Viewer
  // ----------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeTargets = Array.from(document.querySelectorAll("[data-close]"));

  function updateLightboxView() {
    if (!visiblePhotos.length) return;
    const photo = visiblePhotos[currentIndex];
    lightboxCounter.textContent = `${currentIndex + 1} / ${visiblePhotos.length} — ${photo.category}`;
    lightboxTitle.textContent = photo.title || "";
    lightboxCaption.textContent = photo.caption || "";

    lightboxMedia.innerHTML = "";
    if (photo.src) {
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || photo.title || "";
      lightboxMedia.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "lightbox-placeholder";
      ph.innerHTML =
        getCategoryIconSvg(photo.category) +
        `<p><strong>${photo.category} — placeholder slot</strong><br>tharun's actual photograph will appear here once the photography pdf is uploaded and extracted.</p>`;
      lightboxMedia.appendChild(ph);
    }

    const single = visiblePhotos.length <= 1;
    prevBtn.disabled = single;
    nextBtn.disabled = single;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || !visiblePhotos.length) return;
    currentIndex = index;
    lastFocusedEl = triggerEl || document.activeElement;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function showPrev() {
    if (!visiblePhotos.length) return;
    currentIndex = (currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
    updateLightboxView();
  }

  function showNext() {
    if (!visiblePhotos.length) return;
    currentIndex = (currentIndex + 1) % visiblePhotos.length;
    updateLightboxView();
  }

  closeTargets.forEach((el) => el.addEventListener("click", closeLightbox));
  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  if (nextBtn) nextBtn.addEventListener("click", showNext);

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPrev();
    if (event.key === "ArrowRight") showNext();
  });

  renderGallery();
})();
