/* ============================================================================
   PERSONALIZED POD PORTFOLIO — BILINGUAL UI, FILTER, BEFORE/AFTER & CUSTOMIZER
   ============================================================================ */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let currentLang = localStorage.getItem("pod_portfolio_lang") || DATA.defaultLang || "vi";
  let activeFilter = "all";

  // Interactive Mini Clipart Customizer State (Case Study 01)
  const customizerState = {
    hair: "bob", // bob | wavy | bun
    outfit: "coral", // coral | cream | holiday
    pet: "corgi" // corgi | golden | cat
  };

  // Helper: pick localized string
  const t = (val) => {
    if (val && typeof val === "object" && ("vi" in val || "en" in val)) {
      return val[currentLang] ?? val.vi ?? val.en;
    }
    return val ?? "";
  };

  // Helper: nested path lookup in DATA.ui
  const tPath = (path) => {
    const parts = path.split(".");
    let cur = DATA.ui;
    for (const p of parts) {
      cur = cur?.[p];
    }
    return t(cur);
  };

  /* --------------------------------------------------------------------------
     1. RENDER ALL SECTIONS FOR CURRENT LANGUAGE
     -------------------------------------------------------------------------- */
  function renderAll() {
    document.documentElement.lang = currentLang;
    document.title =
      currentLang === "vi"
        ? `${t(DATA.profile.name)}. — Portfolio Thiết Kế POD Cá Nhân Hóa`
        : `${t(DATA.profile.name)}. — Personalized POD Designer Portfolio`;

    // Language switch button states
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    // Brand & i18n data attributes
    const navBrandName = document.getElementById("navBrandName");
    const navRoleBadge = document.getElementById("navRoleBadge");
    const footerName = document.getElementById("footerName");
    if (navBrandName) navBrandName.textContent = t(DATA.profile.name);
    if (navRoleBadge) navRoleBadge.textContent = t(DATA.profile.roleBadge);
    if (footerName) footerName.textContent = `${t(DATA.profile.name)}.`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const txt = tPath(el.dataset.i18n);
      if (txt) el.textContent = txt;
    });

    // Placeholders
    const fName = document.getElementById("fName");
    const fEmail = document.getElementById("fEmail");
    const fMessage = document.getElementById("fMessage");
    if (fName) fName.placeholder = t(DATA.ui.form.namePh);
    if (fEmail) fEmail.placeholder = t(DATA.ui.form.emailPh);
    if (fMessage) fMessage.placeholder = t(DATA.ui.form.msgPh);

    renderHero();
    renderFilters();
    renderWorks();
    renderCaseStudies();
    renderWorkflow();
    renderSkills();
    renderAbout();
    renderContactAndFooter();
  }

  function renderHero() {
    document.getElementById("heroAvailability").textContent = t(DATA.hero.availability);
    document.getElementById("heroHeadline").textContent = t(DATA.hero.headline);
    document.getElementById("heroSubheadline").textContent = t(DATA.hero.subheadline);
    document.getElementById("heroPrimaryCta").textContent = t(DATA.hero.primaryCta);
    document.getElementById("heroCvBtn").textContent = t(DATA.hero.secondaryCta);

    document.getElementById("heroTags").innerHTML = DATA.hero.tags
      .map((tag) => `<span class="tag-pill">${t(tag)}</span>`)
      .join("");

    // Collage labels
    document.getElementById("collageMugBadge").textContent = t(DATA.hero.collage.mugBadge);
    document.getElementById("collageOrnamentBadge").textContent = t(DATA.hero.collage.ornamentBadge);
    document.getElementById("collageClipartTitle").textContent = t(DATA.hero.collage.clipartTitle);
    document.getElementById("collageClipartChips").innerHTML = DATA.hero.collage.clipartLayers
      .map((c) => `<span class="micro-chip">${c}</span>`)
      .join("");

    // Metrics Strip
    document.getElementById("metricsStrip").innerHTML = DATA.hero.metrics
      .map(
        (m) => `
        <div class="metric-cell">
          <div class="metric-cell__top">
            <span class="metric-cell__val">${m.value}</span>
            <span class="metric-cell__unit">${t(m.unit)}</span>
          </div>
          <p class="metric-cell__label">${t(m.label)}</p>
        </div>
      `
      )
      .join("");
  }

  function renderFilters() {
    const bar = document.getElementById("filterBar");
    bar.innerHTML = DATA.filters
      .map(
        (f) => `
        <button
          type="button"
          role="tab"
          aria-selected="${f.id === activeFilter}"
          class="filter-tab ${f.id === activeFilter ? "is-active" : ""}"
          data-filter="${f.id}"
        >
          ${t(f)}
        </button>
      `
      )
      .join("");
  }

  function renderWorks() {
    const grid = document.getElementById("worksGrid");
    const list =
      activeFilter === "all"
        ? DATA.works
        : DATA.works.filter((w) => w.category === activeFilter);

    grid.innerHTML = list
      .map(
        (w) => `
        <article class="work-card" data-open-work="${w.id}" tabindex="0" role="button">
          <div class="work-card__media">
            <img src="${w.mockupImage}" alt="${t(w.title)}" loading="lazy" decoding="async" />
            <span class="work-card__inspect">${t(DATA.ui.modal.inspectBtn)} ⇄</span>
          </div>
          <div class="work-card__body">
            <span class="work-card__tag">${t(w.tag)}</span>
            <h3 class="work-card__title">${t(w.title)}</h3>
            <p class="work-card__summary">${t(w.summary)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     MINI INTERACTIVE CLIPART CUSTOMIZER SVG GENERATOR (CASE STUDY 01)
     -------------------------------------------------------------------------- */
  function buildCustomizerSvg() {
    const hairColors = { bob: "#3B261D", wavy: "#D99B43", bun: "#1E1B22" };
    const outfitColors = { coral: "#E85D4A", cream: "#EADCC8", holiday: "#1F6F54" };
    const hairColor = hairColors[customizerState.hair];
    const outfitColor = outfitColors[customizerState.outfit];

    let hairBack = "";
    let hairFront = "";
    if (customizerState.hair === "bob") {
      hairBack = `<path d="M52 72C52 44 108 44 108 72L112 108C112 114 98 118 80 118C62 118 48 114 48 108Z" fill="${hairColor}"/>`;
      hairFront = `<path d="M55 68C62 50 98 50 105 68C96 60 64 60 55 68Z" fill="${hairColor}"/>`;
    } else if (customizerState.hair === "wavy") {
      hairBack = `<path d="M48 72C48 40 112 40 112 72C116 96 118 124 108 134H52C42 124 44 96 48 72Z" fill="${hairColor}"/>`;
      hairFront = `<path d="M54 68C64 48 96 48 106 68C98 56 66 56 54 68Z" fill="${hairColor}"/>`;
    } else {
      hairBack = `<circle cx="80" cy="40" r="15" fill="${hairColor}"/><path d="M55 72C55 46 105 46 105 72Z" fill="${hairColor}"/>`;
      hairFront = `<path d="M56 68C64 52 96 52 104 68C94 58 66 58 56 68Z" fill="${hairColor}"/>`;
    }

    let petSvg = "";
    if (customizerState.pet === "corgi") {
      petSvg = `
        <g transform="translate(118, 96)">
          <ellipse cx="32" cy="54" rx="22" ry="18" fill="#E69A4A"/>
          <ellipse cx="32" cy="58" rx="14" ry="13" fill="#FFF8EE"/>
          <polygon points="14,18 22,2 28,20" fill="#E69A4A"/>
          <polygon points="50,18 42,2 36,20" fill="#E69A4A"/>
          <circle cx="32" cy="30" r="19" fill="#E69A4A"/>
          <ellipse cx="32" cy="36" rx="12" ry="11" fill="#FFF8EE"/>
          <circle cx="25" cy="28" r="2.6" fill="#18181B"/>
          <circle cx="39" cy="28" r="2.6" fill="#18181B"/>
          <ellipse cx="32" cy="34" rx="3.4" ry="2.4" fill="#18181B"/>
          <path d="M28 39Q32 43 36 39" stroke="#18181B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>`;
    } else if (customizerState.pet === "golden") {
      petSvg = `
        <g transform="translate(118, 96)">
          <ellipse cx="32" cy="54" rx="23" ry="19" fill="#E8C27A"/>
          <ellipse cx="13" cy="34" rx="7" ry="14" fill="#CFA153"/>
          <ellipse cx="51" cy="34" rx="7" ry="14" fill="#CFA153"/>
          <circle cx="32" cy="30" r="19" fill="#E8C27A"/>
          <ellipse cx="32" cy="36" rx="10" ry="8" fill="#F8E7C4"/>
          <circle cx="25" cy="28" r="2.6" fill="#18181B"/>
          <circle cx="39" cy="28" r="2.6" fill="#18181B"/>
          <ellipse cx="32" cy="34" rx="3.8" ry="2.6" fill="#18181B"/>
          <path d="M27 39Q32 44 37 39" stroke="#18181B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>`;
    } else {
      petSvg = `
        <g transform="translate(120, 100)">
          <ellipse cx="30" cy="52" rx="19" ry="17" fill="#27272A"/>
          <ellipse cx="30" cy="55" rx="10" ry="11" fill="#FFFFFF"/>
          <polygon points="14,22 18,4 28,18" fill="#27272A"/>
          <polygon points="46,22 42,4 32,18" fill="#27272A"/>
          <circle cx="30" cy="30" r="17" fill="#27272A"/>
          <ellipse cx="30" cy="36" rx="10" ry="8" fill="#FFFFFF"/>
          <circle cx="23" cy="28" r="2.5" fill="#FACC15"/>
          <circle cx="37" cy="28" r="2.5" fill="#FACC15"/>
          <polygon points="28,33 32,33 30,36" fill="#F472B6"/>
        </g>`;
    }

    return `
      <svg class="customizer-svg" viewBox="0 0 210 185" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Soft anchor grid lines -->
        <line x1="80" y1="12" x2="80" y2="174" stroke="#E85D4A" stroke-opacity="0.16" stroke-dasharray="4 4"/>
        <line x1="150" y1="12" x2="150" y2="174" stroke="#0D9488" stroke-opacity="0.18" stroke-dasharray="4 4"/>
        <!-- Character Layer -->
        ${hairBack}
        <!-- Body / Outfit -->
        <path d="M46 168C46 130 60 116 80 116C100 116 114 130 114 168Z" fill="${outfitColor}"/>
        ${customizerState.outfit === "holiday" ? `<path d="M62 142H98M66 154H94" stroke="#FDE68A" stroke-width="3" stroke-dasharray="6 4"/>` : ""}
        <!-- Neck & Face -->
        <rect x="73" y="102" width="14" height="16" rx="6" fill="#F5CBA7"/>
        <circle cx="80" cy="80" r="24" fill="#FAD7B8"/>
        <circle cx="71" cy="80" r="2.7" fill="#18181B"/>
        <circle cx="89" cy="80" r="2.7" fill="#18181B"/>
        <circle cx="65" cy="86" r="3.6" fill="#F472B6" fill-opacity="0.35"/>
        <circle cx="95" cy="86" r="3.6" fill="#F472B6" fill-opacity="0.35"/>
        <path d="M74 90Q80 95 86 90" stroke="#9A3412" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${hairFront}
        <!-- Pet Layer -->
        ${petSvg}
      </svg>
    `;
  }

  function renderCustomizerMarkup() {
    const labels =
      currentLang === "vi"
        ? {
            title: "Thử Demo Hệ Thống Clipart Live-Preview",
            hair: "Kiểu tóc (Hair Layer)",
            outfit: "Trang phục (Outfit Layer)",
            pet: "Thú cưng (Pet Layer)",
            hairs: [
              { id: "bob", label: "Tóc Bob Nâu" },
              { id: "wavy", label: "Sóng Vàng" },
              { id: "bun", label: "Búi Cao Đen" }
            ],
            outfits: [
              { id: "coral", label: "Len Coral" },
              { id: "cream", label: "Hoodie Kem" },
              { id: "holiday", label: "Len Noel" }
            ],
            pets: [
              { id: "corgi", label: "Corgi" },
              { id: "golden", label: "Golden" },
              { id: "cat", label: "Mèo Tuxedo" }
            ]
          }
        : {
            title: "Interactive Mini Clipart Preview",
            hair: "Hair Layer",
            outfit: "Outfit Layer",
            pet: "Pet Breed Layer",
            hairs: [
              { id: "bob", label: "Brown Bob" },
              { id: "wavy", label: "Blonde Wavy" },
              { id: "bun", label: "Black Bun" }
            ],
            outfits: [
              { id: "coral", label: "Coral Knit" },
              { id: "cream", label: "Cream Hoodie" },
              { id: "holiday", label: "Holiday Knit" }
            ],
            pets: [
              { id: "corgi", label: "Corgi" },
              { id: "golden", label: "Golden" },
              { id: "cat", label: "Tuxedo Cat" }
            ]
          };

    return `
      <div class="customizer-widget" id="customizerWidget">
        <div class="customizer-stage">
          <span class="customizer-stage__badge">LIVE LAYER PREVIEW</span>
          <div id="customizerSvgHost">${buildCustomizerSvg()}</div>
          <div class="customizer-layers" id="customizerLayerReadout">
            L1:${customizerState.outfit} · L2:${customizerState.hair} · L3:${customizerState.pet}
          </div>
        </div>
        <div class="customizer-controls">
          <div class="customizer-controls__title">${labels.title}</div>
          <div>
            <span class="cust-group__label">${labels.hair}</span>
            <div class="cust-pills">
              ${labels.hairs
                .map(
                  (h) =>
                    `<button type="button" class="cust-pill ${customizerState.hair === h.id ? "is-active" : ""}" data-cust-key="hair" data-cust-val="${h.id}">${h.label}</button>`
                )
                .join("")}
            </div>
          </div>
          <div>
            <span class="cust-group__label">${labels.outfit}</span>
            <div class="cust-pills">
              ${labels.outfits
                .map(
                  (o) =>
                    `<button type="button" class="cust-pill ${customizerState.outfit === o.id ? "is-active" : ""}" data-cust-key="outfit" data-cust-val="${o.id}">${o.label}</button>`
                )
                .join("")}
            </div>
          </div>
          <div>
            <span class="cust-group__label">${labels.pet}</span>
            <div class="cust-pills">
              ${labels.pets
                .map(
                  (p) =>
                    `<button type="button" class="cust-pill ${customizerState.pet === p.id ? "is-active" : ""}" data-cust-key="pet" data-cust-val="${p.id}">${p.label}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCaseStudies() {
    const list = document.getElementById("caseList");
    list.innerHTML = DATA.caseStudies
      .map(
        (cs, idx) => `
        <article class="case-card ${idx % 2 === 1 ? "case-card--reverse" : ""}">
          <div class="case-card__visual">
            ${
              cs.hasCustomizer
                ? renderCustomizerMarkup()
                : `<img class="case-card__img" src="${cs.image}" alt="${t(cs.title)}" loading="lazy" />`
            }
          </div>
          <div class="case-card__content">
            <span class="case-card__num">PROJECT ${cs.num} · ${t(cs.niche)}</span>
            <h3 class="case-card__title">${t(cs.title)}</h3>
            <div class="case-points">
              <p class="case-point"><strong>${t(DATA.ui.modal.challengeLabel)}:</strong> ${t(cs.challenge)}</p>
              <p class="case-point"><strong>${t(DATA.ui.modal.solutionLabel)}:</strong> ${t(cs.solution)}</p>
              <p class="case-point"><strong>${t(DATA.ui.modal.impactLabel)}:</strong> ${t(cs.impact)}</p>
            </div>
            <button type="button" class="btn btn--outline" data-open-case="${idx}">
              ${t(DATA.ui.sections.readCaseBtn)} →
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderWorkflow() {
    document.getElementById("workflowGrid").innerHTML = DATA.workflow
      .map(
        (step) => `
        <li class="workflow-step">
          <div class="workflow-step__num">${step.num}</div>
          <h3 class="workflow-step__title">${t(step.title)}</h3>
          <p class="workflow-step__desc">${t(step.desc)}</p>
        </li>
      `
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    grid.innerHTML = DATA.skillsColumns
      .map((col) => {
        let body = "";
        if (col.items) {
          body = `
            <ul class="skill-list">
              ${col.items
                .map(
                  (it) => `
                <li>
                  <strong>${t(it.name)}</strong>
                  <span>${t(it.detail)}</span>
                </li>
              `
                )
                .join("")}
            </ul>
          `;
        } else if (col.software) {
          body = `
            <div class="soft-list">
              ${col.software
                .map(
                  (s) => `
                <div class="soft-item">
                  <div class="soft-item__icon" style="color:${s.color}; background:${s.bg}">${s.code}</div>
                  <div>
                    <strong>${s.name}</strong>
                    <p>${t(s.detail)}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
            <div class="ai-box">
              <div class="ai-box__head">
                <span class="ai-box__title">${t(col.aiBox.title)}</span>
                <div class="ai-pills">
                  ${col.aiBox.models.map((m) => `<span class="ai-pill">✦ ${m}</span>`).join("")}
                </div>
              </div>
              <ul class="ai-points">
                ${col.aiBox.points.map((pt) => `<li>${t(pt)}</li>`).join("")}
              </ul>
            </div>
          `;
        } else if (col.niches) {
          const nicheLabel = currentLang === "vi" ? "Niche thế mạnh" : "Winning Niches";
          const surfLabel = currentLang === "vi" ? "Bề mặt sản phẩm POD" : "Product Surfaces";
          body = `
            <div>
              <div class="chip-group__label">${nicheLabel}</div>
              <div class="chip-wrap">
                ${col.niches.map((n) => `<span class="niche-chip">${t(n)}</span>`).join("")}
              </div>
            </div>
            <div>
              <div class="chip-group__label">${surfLabel}</div>
              <div class="chip-wrap">
                ${col.surfaces.map((s) => `<span class="surface-chip">${s}</span>`).join("")}
              </div>
            </div>
          `;
        }

        return `
          <article class="skill-col ${col.featured ? "skill-col--featured" : ""}">
            <div>
              <div class="skill-col__badge">
                <span class="skill-col__dot" style="background:${col.accent}"></span>
                <span>${t(col.badge)}</span>
              </div>
              <h3 class="skill-col__title">${t(col.title)}</h3>
            </div>
            ${body}
          </article>
        `;
      })
      .join("");
  }

  function renderAbout() {
    document.getElementById("aboutGreeting").textContent = t(DATA.about.greeting);
    document.getElementById("aboutLocation").textContent = t(DATA.profile.location);
    document.getElementById("aboutBio").textContent = t(DATA.about.bio);
    document.getElementById("aboutQuote").textContent = t(DATA.about.quote);

    document.getElementById("experienceTimeline").innerHTML = DATA.about.experience
      .map(
        (exp) => `
        <div class="timeline-item">
          <div class="timeline-item__period">${t(exp.period)}</div>
          <h4 class="timeline-item__role">${t(exp.role)}</h4>
          <p class="timeline-item__company">${t(exp.company)}</p>
          <ul class="timeline-item__bullets">
            ${exp.bullets.map((b) => `<li>${t(b)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  function renderContactAndFooter() {
    const emailEl = document.getElementById("contactEmail");
    emailEl.textContent = DATA.profile.email;
    emailEl.href = `mailto:${DATA.profile.email}`;

    document.getElementById("contactLocation").textContent = t(DATA.profile.location);
    document.getElementById("contactSocials").innerHTML = DATA.profile.socials
      .map(
        (s) =>
          `<a href="${s.url}" class="social-pill" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`
      )
      .join("");

    document.getElementById("footerDisclaimer").textContent = t(DATA.ui.footerDisclaimer);
  }

  /* --------------------------------------------------------------------------
     2. MODALS: WORK BEFORE/AFTER SLIDER, FULL 5-BLOCK CASE STUDY & CV PREVIEW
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

  function openWorkModal(workId) {
    const w = DATA.works.find((item) => item.id === workId);
    if (!w) return;

    openModal(`
      <div class="work-modal-grid">
        <div>
          <div class="ba-slider" id="baSlider" style="--pos: 46%">
            <img class="ba-slider__img" src="${w.mockupImage}" alt="${t(w.title)} Mockup" />
            <div class="ba-slider__before">
              <img class="ba-slider__img" src="${w.artworkImage}" alt="${t(w.title)} 2D Artwork" />
              <div class="ba-slider__prepress"></div>
            </div>
            <span class="ba-slider__label ba-slider__label--left">${t(DATA.ui.modal.beforeLabel)}</span>
            <span class="ba-slider__label ba-slider__label--right">${t(DATA.ui.modal.afterLabel)}</span>
            <div class="ba-slider__divider"><div class="ba-slider__handle">⇄</div></div>
            <input
              type="range"
              min="5"
              max="95"
              value="46"
              class="ba-slider__range"
              id="baRange"
              aria-label="Compare 2D Artwork and Final Mockup"
            />
          </div>
          <p class="ba-hint">${t(DATA.ui.modal.dragHint)}</p>
        </div>

        <div>
          <span class="work-card__tag">${t(w.tag)}</span>
          <h3 class="case-card__title" id="modalHeading" style="margin-top:6px">${t(w.title)}</h3>
          <div class="modal-meta-pills">
            <span class="tag-pill">${t(w.role)}</span>
            <span class="tag-pill">${t(w.product)}</span>
            <span class="tag-pill">${t(w.niche)}</span>
          </div>

          <div class="modal-block">
            <h4>${t(DATA.ui.modal.conceptLabel)}</h4>
            <p>${t(w.concept)}</p>
          </div>

          <div class="modal-block">
            <h4>${t(DATA.ui.modal.customLabel)}</h4>
            <div class="chip-wrap">
              ${w.customizations.map((c) => `<span class="niche-chip">${c}</span>`).join("")}
            </div>
          </div>

          <div class="modal-block">
            <h4>${t(DATA.ui.modal.specsLabel)}</h4>
            <div class="specs-box">${w.printSpecs}</div>
          </div>
        </div>
      </div>
    `);

    const range = document.getElementById("baRange");
    const slider = document.getElementById("baSlider");
    if (range && slider) {
      range.addEventListener("input", () => {
        slider.style.setProperty("--pos", `${range.value}%`);
      });
    }
  }

  function openCaseStudyModal(idx) {
    const cs = DATA.caseStudies[idx];
    if (!cs) return;
    const isVi = currentLang === "vi";

    openModal(`
      <span class="case-card__num">CASE STUDY ${cs.num} · ${t(cs.niche)}</span>
      <h3 class="case-card__title" id="modalHeading">${t(cs.title)}</h3>

      <div class="cs-overview-bar">
        <div><small>${isVi ? "Vai trò" : "Role"}</small><strong>${t(cs.overview.role)}</strong></div>
        <div><small>${isVi ? "Thời gian" : "Timeline"}</small><strong>${t(cs.overview.timeline)}</strong></div>
        <div><small>${isVi ? "Công cụ" : "Tools"}</small><strong>${cs.overview.tools}</strong></div>
        <div><small>${isVi ? "Sản phẩm" : "Products"}</small><strong>${cs.overview.products}</strong></div>
      </div>

      <img src="${cs.image}" alt="${t(cs.title)}" style="width:100%; border-radius:16px; margin-bottom:22px; border:1px solid var(--border)" />

      <div class="modal-block">
        <h4>01 · ${isVi ? "Bài Toán & Customer Insight" : "Context & Customer Insight"}</h4>
        <p>${t(cs.challenge)}</p>
      </div>

      <div class="modal-block">
        <h4>02 · ${isVi ? "Giải Pháp & Kỹ Thuật Tách Lớp / Prepress" : "System & Art Breakdown"}</h4>
        <p>${t(cs.solution)}</p>
        <p style="margin-top:8px">${t(cs.breakdown)}</p>
      </div>

      <div class="modal-block">
        <h4>03 · ${isVi ? "Nhân Bản Đa Dòng Sản Phẩm (Multi-SKU Adaptation)" : "Multi-SKU Adaptation"}</h4>
        <div class="cs-sku-grid">
          ${cs.multiSku
            .map(
              (s) => `
            <div class="cs-sku-card">
              <strong>${s.sku}</strong>
              <span>${t(s.note)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="modal-block">
        <h4>04 · ${isVi ? "Hiệu Quả & Kết Quả Thực Tế" : "Impact & Outcome"}</h4>
        <p><strong>${t(cs.impact)}</strong></p>
      </div>
    `);
  }

  function openCvModal() {
    if (DATA.profile.cvPdfUrl) {
      window.open(DATA.profile.cvPdfUrl, "_blank", "noopener");
      return;
    }
    const isVi = currentLang === "vi";
    openModal(`
      <p class="eyebrow">RESUME / CV PREVIEW</p>
      <h3 class="case-card__title" id="modalHeading">${t(DATA.profile.fullName)} — Personalized POD Designer</h3>
      <p style="color:var(--ink-muted); font-size:0.9rem; margin-bottom:18px">
        ${DATA.profile.email} · ${t(DATA.profile.location)}
      </p>
      <div class="modal-block">
        <h4>${isVi ? "Tóm tắt năng lực" : "Summary"}</h4>
        <p>${t(DATA.about.bio)}</p>
      </div>
      <div class="modal-block">
        <h4>${isVi ? "Phần mềm & AI Workflow" : "Software & AI Stack"}</h4>
        <div class="specs-box">2D: Adobe Photoshop, Adobe Illustrator · 3D: Blender · AI: ChatGPT, Codex, Gemini (Prompt Skill & Prompt Style Custom) · POD Specs: Teeinblue / Customily, 300 DPI, Laser Cutlines</div>
      </div>
      <div class="modal-block">
        <h4>${isVi ? "Kinh nghiệm" : "Experience"}</h4>
        ${DATA.about.experience
          .map(
            (e) => `
          <p style="margin-bottom:10px">
            <strong>${t(e.role)}</strong> (${t(e.period)}) — ${t(e.company)}
          </p>
        `
          )
          .join("")}
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:20px">
        <button type="button" class="btn btn--primary" onclick="window.print()">
          ${isVi ? "In / Lưu thành PDF" : "Print / Save as PDF"}
        </button>
        <a href="#contact" class="btn btn--outline" data-close-modal>
          ${isVi ? "Liên hệ trao đổi" : "Contact Me"}
        </a>
      </div>
    `);
  }

  /* --------------------------------------------------------------------------
     3. GLOBAL EVENTS
     -------------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    // Language switch
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      currentLang = langBtn.dataset.lang;
      localStorage.setItem("pod_portfolio_lang", currentLang);
      renderAll();
      return;
    }

    // Filter tabs
    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      activeFilter = filterBtn.dataset.filter;
      renderFilters();
      renderWorks();
      return;
    }

    // Interactive Mini Clipart Customizer pills
    const custBtn = e.target.closest("[data-cust-key]");
    if (custBtn) {
      const key = custBtn.dataset.custKey;
      const val = custBtn.dataset.custVal;
      customizerState[key] = val;
      const svgHost = document.getElementById("customizerSvgHost");
      const readout = document.getElementById("customizerLayerReadout");
      if (svgHost) svgHost.innerHTML = buildCustomizerSvg();
      if (readout) {
        readout.textContent = `L1:${customizerState.outfit} · L2:${customizerState.hair} · L3:${customizerState.pet}`;
      }
      custBtn.parentElement.querySelectorAll(".cust-pill").forEach((b) => {
        b.classList.toggle("is-active", b === custBtn);
      });
      return;
    }

    // Open Work Modal (from gallery card or hero collage)
    const workTrigger = e.target.closest("[data-open-work], [data-quick-work]");
    if (workTrigger) {
      const id = workTrigger.dataset.openWork || workTrigger.dataset.quickWork;
      openWorkModal(id);
      return;
    }

    // Open Full Case Study Modal
    const caseTrigger = e.target.closest("[data-open-case]");
    if (caseTrigger) {
      openCaseStudyModal(Number(caseTrigger.dataset.openCase));
      return;
    }

    // Close Modal
    if (e.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // CV Buttons
  document.getElementById("heroCvBtn")?.addEventListener("click", openCvModal);
  document.getElementById("mobileCvBtn")?.addEventListener("click", openCvModal);

  // Mobile Menu Toggle
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      navBurger.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileMenu.hidden = true;
        navBurger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Toast & Copy Email
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 2600);
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(DATA.profile.email);
    } catch {}
    showToast(`${t(DATA.ui.form.copiedToast)}: ${DATA.profile.email}`);
  });

  // Contact Form
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      formStatus.classList.add("is-error");
      formStatus.textContent = t(DATA.ui.form.validationErr);
      return;
    }

    formStatus.classList.remove("is-error");
    submitBtn.disabled = true;
    submitBtn.textContent = t(DATA.ui.form.sendingBtn);

    if (DATA.profile.formspreeEndpoint) {
      try {
        const res = await fetch(DATA.profile.formspreeEndpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error("Failed");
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
    }

    submitBtn.disabled = false;
    submitBtn.textContent = t(DATA.ui.form.submitBtn);
  });

  // Top Scroll Progress
  const progressBar = document.getElementById("scrollProgressBar");
  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && h > 0) {
        progressBar.style.width = `${Math.min(100, (window.scrollY / h) * 100)}%`;
      }
    },
    { passive: true }
  );

  // Initial render
  renderAll();
})();
