/* ============================================================================
   VISUAL-FIRST POD PORTFOLIO — REAL PRODUCTS, YEAR + THEME FILTERS & GALLERY
   ============================================================================ */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let currentLang = localStorage.getItem("pod_portfolio_lang") || DATA.defaultLang || "vi";
  let activeTheme = "all";
  let activeYear = "all";

  const t = (val) => {
    if (val && typeof val === "object" && ("vi" in val || "en" in val)) {
      return val[currentLang] ?? val.vi ?? val.en;
    }
    return val ?? "";
  };

  const tUi = (path) => {
    let cur = DATA.ui;
    for (const k of path.split(".")) cur = cur?.[k];
    return t(cur);
  };

  function renderAll() {
    document.documentElement.lang = currentLang;
    document.title =
      currentLang === "vi"
        ? `${t(DATA.profile.shortName)} — Portfolio Thiết Kế POD`
        : `${t(DATA.profile.shortName)} — POD Designer Portfolio`;

    document.querySelectorAll(".lang-switch__btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.lang === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const txt = tUi(el.dataset.i18n);
      if (txt) el.textContent = txt;
    });

    // Hero
    document.getElementById("heroTitleText").textContent = `${t(DATA.profile.heroPrefix)} ${t(DATA.profile.shortName)}`;
    document.getElementById("heroTagline").textContent = t(DATA.profile.tagline);
    document.getElementById("heroAvailability").textContent = t(DATA.profile.availability);
    document.getElementById("heroCtaText").textContent = t(DATA.ui.heroCta);
    document.getElementById("heroSubCta").textContent = t(DATA.ui.heroSubCta);

    document.getElementById("heroMetrics").innerHTML = DATA.ui.metrics
      .map((m) => `<div class="mini-metric"><strong>${m.val}</strong><span>${t(m.label)}</span></div>`)
      .join("");

    // Platforms & Dual Marquee
    document.getElementById("platformsList").innerHTML = DATA.platforms
      .map((p) => `<span class="platform-chip">${p}</span>`)
      .join("");

    renderMarquee("marqueeTrack1", DATA.marqueeRow1);
    renderMarquee("marqueeTrack2", DATA.marqueeRow2);

    // Works Gallery (Year + Theme Dual Filter)
    document.getElementById("worksHeading").textContent = t(DATA.ui.worksHeading);
    document.getElementById("worksHint").textContent = t(DATA.ui.worksHint);
    document.getElementById("themeFilterLabel").textContent = t(DATA.ui.themeLabel);
    document.getElementById("yearFilterLabel").textContent = t(DATA.ui.yearLabel);
    renderFilters();
    renderWorks();

    // About (2 crisp lines only)
    document.getElementById("aboutHeadingOutline").textContent = t(DATA.ui.aboutHeading);
    document.getElementById("aboutHeadingFill").textContent = t(DATA.ui.aboutHeading);
    const lines = DATA.ui.aboutLines[currentLang] || DATA.ui.aboutLines.vi;
    document.getElementById("aboutCopy").innerHTML = lines
      .map((line) => `<p>${line.split(" ").map((w) => `<span class="reveal-word">${w}</span>`).join(" ")}</p>`)
      .join("");

    // 5-Step Workflow
    document.getElementById("processHeading").textContent = t(DATA.ui.processHeading);
    document.getElementById("workflowList").innerHTML = DATA.workflow
      .map(
        (s) => `
        <li class="workflow-step is-visible">
          <div class="workflow-step__num">${s.num}</div>
          <h3 class="workflow-step__title">${t(s.title)}</h3>
          <p class="workflow-step__note">${t(s.note)}</p>
        </li>
      `
      )
      .join("");

    // Sticky Stacking Projects (Top Best-Sellers)
    document.getElementById("casesHeading").textContent = t(DATA.ui.casesHeading);
    document.getElementById("casesHint").textContent = t(DATA.ui.casesHint);
    renderProjects();

    // Skills & Tools
    document.getElementById("skillsHeading").textContent = t(DATA.ui.skillsHeading);
    renderSkills();

    // Contact & Footer
    document.getElementById("contactTitle").innerHTML = t(DATA.ui.contactTitle).replace(/\n/g, "<br />");
    document.getElementById("contactNote").textContent = t(DATA.ui.contactNote);
    document.getElementById("copyEmailBtn").textContent = t(DATA.ui.form.copy);
    document.getElementById("lblName").textContent = t(DATA.ui.form.name);
    document.getElementById("lblEmail").textContent = t(DATA.ui.form.email);
    document.getElementById("lblPhone").textContent = t(DATA.ui.form.phone);
    document.getElementById("lblMsg").textContent = t(DATA.ui.form.msg);
    document.getElementById("contactSubmitBtn").textContent = t(DATA.ui.form.send);

    const emailLink = document.getElementById("contactEmailLink");
    emailLink.textContent = DATA.profile.email;
    emailLink.href = `mailto:${DATA.profile.email}`;

    document.getElementById("footerBrandText").innerHTML = t(DATA.profile.brandName).replace(" ", "<br />");
    document.getElementById("footerSocialTitle").textContent = t(DATA.ui.footerSocial);
    document.getElementById("footerContactTitle").textContent = t(DATA.ui.footerContact);
    document.getElementById("footerSocials").innerHTML = DATA.profile.socials
      .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`)
      .join("");
    document.getElementById("footerContact").innerHTML = `
      <li><a href="mailto:${DATA.profile.email}">${DATA.profile.email}</a></li>
      <li>${DATA.profile.phone}</li>
      <li>${t(DATA.profile.location)}</li>
    `;
    document.getElementById("footerYear").textContent = new Date().getFullYear();
    document.getElementById("footerCopyrightName").textContent = t(DATA.profile.brandName);
    document.getElementById("footerNda").textContent = t(DATA.ui.footerNda);

    updateScrollEffects();
  }

  function renderMarquee(id, items) {
    document.getElementById(id).innerHTML = [...items, ...items]
      .map(
        (m, idx) => `
        <div class="marquee-card" data-open-work="${m.id}" role="button" tabindex="0">
          <img src="${m.src}" alt="${m.title}" loading="${idx < 6 ? "eager" : "lazy"}" decoding="async" />
          <span class="marquee-card__pill">${m.title} · ${m.note}</span>
        </div>
      `
      )
      .join("");
  }

  function renderFilters() {
    document.getElementById("themeFilterBar").innerHTML = DATA.themeFilters
      .map(
        (f) => `
        <button type="button" class="filter-tab ${f.id === activeTheme ? "is-active" : ""}" data-theme="${f.id}">
          ${t(f)}
        </button>
      `
      )
      .join("");

    document.getElementById("yearFilterBar").innerHTML = DATA.yearFilters
      .map(
        (y) => `
        <button type="button" class="filter-tab filter-tab--year ${y.id === activeYear ? "is-active" : ""}" data-year="${y.id}">
          ${t(y)}
        </button>
      `
      )
      .join("");
  }

  function renderWorks() {
    const list = DATA.works.filter((w) => {
      const okTheme = activeTheme === "all" || w.theme === activeTheme;
      const okYear = activeYear === "all" || w.year === activeYear;
      return okTheme && okYear;
    });

    const grid = document.getElementById("worksGrid");
    if (!list.length) {
      grid.innerHTML = `<div class="works-empty">${t(DATA.ui.emptyWorks)}</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (w) => `
        <article class="work-card" data-open-work="${w.id}" role="button" tabindex="0">
          <div class="work-card__media">
            <img src="${w.gallery[0]}" alt="${t(w.title)}" loading="lazy" decoding="async" />
            <div class="work-card__badges">
              <span class="work-badge">${w.year} · ${w.store}</span>
              <span class="work-badge work-badge--hot">${w.badge}</span>
            </div>
          </div>
          <div class="work-card__footer">
            <h3 class="work-card__title">${t(w.title)}</h3>
            <div class="note-chips">
              ${w.notes.map((n) => `<span class="note-chip">${n}</span>`).join("")}
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderProjects() {
    document.getElementById("projectsStack").innerHTML = DATA.projects
      .map(
        (p, idx) => `
        <article class="project-card" style="--stack-index: ${idx}">
          <div class="project-card__head">
            <div class="project-card__meta">
              <span class="project-card__num">${p.num}</span>
              <div>
                <h3 class="project-card__title">${p.title}</h3>
                <p class="project-card__sub">${t(p.subtitle)}</p>
              </div>
            </div>
            <div class="note-chips">
              ${p.tags.map((tg) => `<span class="note-chip">${tg}</span>`).join("")}
            </div>
          </div>

          <div class="project-card__bento">
            <button type="button" class="project-card__img-btn project-card__main" data-zoom-img="${p.images.main}" data-zoom-title="${p.title}">
              <img src="${p.images.main}" alt="${p.title}" loading="lazy" decoding="async" />
            </button>
            <div class="project-card__side">
              <button type="button" class="project-card__img-btn project-card__sub-img" data-zoom-img="${p.images.sub1}" data-zoom-title="${p.title}">
                <img src="${p.images.sub1}" alt="${p.title} mockup 2" loading="lazy" decoding="async" />
              </button>
              <button type="button" class="project-card__img-btn project-card__sub-img" data-zoom-img="${p.images.sub2}" data-zoom-title="${p.title}">
                <img src="${p.images.sub2}" alt="${p.title} mockup 3" loading="lazy" decoding="async" />
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSkills() {
    document.getElementById("skillsBento").innerHTML = DATA.skills
      .map((s) => {
        if (s.tools) {
          return `
            <article class="skill-card">
              <div class="skill-card__badge">
                <span class="skill-card__dot" style="background:${s.accent}"></span>
                <span>${s.badge}</span>
              </div>
              ${s.tools
                .map(
                  (tl) => `
                <div class="tool-row">
                  <div class="tool-row__icon" style="color:${tl.color}; background:${tl.bg}">${tl.code}</div>
                  <div>
                    <div class="tool-row__name">${tl.name}</div>
                    <div class="note-chips">${tl.tags.map((tg) => `<span class="note-chip">${tg}</span>`).join("")}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </article>
          `;
        }
        return `
          <article class="skill-card skill-card--featured">
            <div class="ai-bar">
              <div class="skill-card__badge">
                <span class="skill-card__dot" style="background:${s.accent}"></span>
                <span>${s.badge}</span>
              </div>
              <div class="ai-models">
                ${s.models.map((m) => `<span class="ai-pill">✦ ${m}</span>`).join("")}
              </div>
            </div>
            <div class="ai-chips">
              ${s.chips.map((c) => `<span class="ai-chip">${t(c)}</span>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
     SCROLL MOTION (60fps rAF)
     -------------------------------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgressBar");
  const aboutSection = document.getElementById("about");
  const aboutHeadingFill = document.getElementById("aboutHeadingFill");
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  let ticking = false;

  function updateScrollEffects() {
    ticking = false;
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) {
      progressBar.style.width = `${Math.min(100, (scrollY / docH) * 100)}%`;
    }

    if (aboutSection) {
      const rect = aboutSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (rect.height * 0.72)));
      if (aboutHeadingFill) {
        aboutHeadingFill.style.setProperty("--fill-progress", `${Math.min(100, p * 155)}%`);
      }
      const words = aboutSection.querySelectorAll(".reveal-word");
      const lit = Math.floor(p * words.length * 1.25);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    }

    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const sp = parseFloat(el.dataset.parallax || "0.1");
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(0, ${-(r.top + r.height / 2 - vh / 2) * sp}px, 0)`;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );

  const heroAvatarWrap = document.getElementById("heroAvatarWrap");
  if (heroAvatarWrap && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroAvatarWrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }

  /* --------------------------------------------------------------------------
     MODALS (MULTI-ANGLE REAL GALLERY LIGHTBOX + CONCISE TASK NOTES)
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("appModal");
  const modalBody = document.getElementById("modalBody");

  function openModal(html) {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openWorkLightbox(workId) {
    const w = DATA.works.find((x) => x.id === workId);
    if (!w) return;
    openModal(`
      <div class="modal-grid">
        <div>
          <img class="modal-gallery__main" id="modalMainImg" src="${w.gallery[0]}" alt="${t(w.title)}" />
          <div class="modal-gallery__thumbs">
            ${w.gallery
              .map(
                (src, idx) => `
              <button type="button" class="modal-thumb ${idx === 0 ? "is-active" : ""}" data-swap-img="${src}">
                <img src="${src}" alt="Angle ${idx + 1}" />
              </button>
            `
              )
              .join("")}
          </div>
        </div>
        <div class="modal-notes">
          <div class="note-chips">
            <span class="work-badge">${w.year} · ${w.store}</span>
            <span class="work-badge work-badge--hot">${w.badge}</span>
          </div>
          <h3 class="modal-notes__title" id="modalTitle">${t(w.title)}</h3>
          <div class="note-box"><small>${t(DATA.ui.modal.sales)}</small><p>${t(w.salesNote)}</p></div>
          <div class="note-box"><small>${t(DATA.ui.modal.task)}</small><p>${t(w.taskNote)}</p></div>
          <div class="note-box"><small>${t(DATA.ui.modal.spec)}</small><p style="font-family:var(--font-mono); font-size:0.74rem">${w.spec}</p></div>
          <div class="note-box"><small>${t(DATA.ui.modal.custom)}</small><p>${w.custom}</p></div>
          <a href="${w.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-store-link">
            ${t(DATA.ui.modal.liveLink)}
          </a>
        </div>
      </div>
    `);
  }

  /* --------------------------------------------------------------------------
     EVENTS
     -------------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      currentLang = langBtn.dataset.lang;
      localStorage.setItem("pod_portfolio_lang", currentLang);
      renderAll();
      return;
    }

    const themeBtn = e.target.closest("[data-theme]");
    if (themeBtn) {
      activeTheme = themeBtn.dataset.theme;
      renderFilters();
      renderWorks();
      return;
    }

    const yearBtn = e.target.closest("[data-year]");
    if (yearBtn) {
      activeYear = yearBtn.dataset.year;
      renderFilters();
      renderWorks();
      return;
    }

    const swapThumb = e.target.closest("[data-swap-img]");
    if (swapThumb) {
      const mainImg = document.getElementById("modalMainImg");
      if (mainImg) mainImg.src = swapThumb.dataset.swapImg;
      swapThumb.parentElement.querySelectorAll(".modal-thumb").forEach((b) => b.classList.toggle("is-active", b === swapThumb));
      return;
    }

    const workCard = e.target.closest("[data-open-work]");
    if (workCard) {
      openWorkLightbox(workCard.dataset.openWork);
      return;
    }

    const zoomBtn = e.target.closest("[data-zoom-img]");
    if (zoomBtn) {
      openModal(`
        <h3 class="modal-notes__title" id="modalTitle" style="margin-bottom:12px">${zoomBtn.dataset.zoomTitle}</h3>
        <img src="${zoomBtn.dataset.zoomImg}" alt="${zoomBtn.dataset.zoomTitle}" style="width:100%; max-height:74vh; object-fit:contain; border-radius:16px" />
      `);
      return;
    }

    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Mobile Menu
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  navBurger?.addEventListener("click", () => {
    const open = !mobileMenu.hidden;
    mobileMenu.hidden = open;
    navBurger.setAttribute("aria-expanded", String(!open));
  });
  mobileMenu?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      navBurger.setAttribute("aria-expanded", "false");
    })
  );

  // Toast, Copy Email & Contact Form
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 2400);
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(DATA.profile.email); } catch {}
    showToast(`${t(DATA.ui.form.copied)}: ${DATA.profile.email}`);
  });

  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      formStatus.classList.add("is-error");
      formStatus.textContent = t(DATA.ui.form.err);
      return;
    }
    formStatus.classList.remove("is-error");
    submitBtn.disabled = true;
    submitBtn.textContent = t(DATA.ui.form.sending);

    if (DATA.profile.formspreeEndpoint) {
      try {
        const res = await fetch(DATA.profile.formspreeEndpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error();
        formStatus.textContent = t(DATA.ui.form.liveOk);
        form.reset();
        showToast("✓");
      } catch {
        formStatus.classList.add("is-error");
        formStatus.textContent = DATA.profile.email;
      }
    } else {
      await new Promise((r) => setTimeout(r, 380));
      formStatus.textContent = t(DATA.ui.form.demoOk);
      form.reset();
      showToast("✨");
    }
    submitBtn.disabled = false;
    submitBtn.textContent = t(DATA.ui.form.send);
  });

  renderAll();
})();
