/* ============================================================================
   POD DESIGNER PORTFOLIO — INTERACTIONS & SCROLL ANIMATIONS
   ============================================================================ */

(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* --------------------------------------------------------------------------
     1. HYDRATE CONTENT FROM PORTFOLIO_DATA
     -------------------------------------------------------------------------- */
  const heroTitleText = document.getElementById("heroTitleText");
  const heroTagline = document.getElementById("heroTagline");
  const heroAvailability = document.getElementById("heroAvailability");
  const heroAvatar = document.getElementById("heroAvatar");

  if (heroTitleText) {
    heroTitleText.textContent = `${data.profile.heroPrefix} ${data.profile.shortName}`;
    document.title = `${data.profile.shortName} — Portfolio Thiết Kế POD`;
  }
  if (heroTagline) heroTagline.textContent = data.profile.tagline;
  if (heroAvailability) heroAvailability.textContent = data.profile.availability;
  if (heroAvatar && data.profile.avatarImage) heroAvatar.src = data.profile.avatarImage;

  // Platforms strip
  const platformsList = document.getElementById("platformsList");
  if (platformsList) {
    platformsList.innerHTML = data.platforms
      .map(
        (p) => `
        <div class="platform-item">
          <span class="platform-item__name">${p.name}</span>
          <span class="platform-item__sub">${p.sub}</span>
        </div>
      `
      )
      .join("");
  }

  // Dual-row Gallery Marquee (duplicate items for seamless infinite loop)
  function renderGalleryRow(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el || !items?.length) return;
    const cards = [...items, ...items]
      .map(
        (item, idx) => `
        <div class="gallery-card" role="button" tabindex="0"
             data-lightbox-src="${item.src}"
             data-lightbox-title="${item.title}"
             data-lightbox-tag="${item.tag}"
             aria-label="Inspect ${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="${idx < 5 ? "eager" : "lazy"}" decoding="async" />
          <div class="gallery-card__overlay">
            <span class="gallery-card__tag">${item.tag}</span>
            <span class="gallery-card__title">${item.title}</span>
          </div>
        </div>
      `
      )
      .join("");
    el.innerHTML = cards;
  }

  renderGalleryRow("galleryTrack1", data.galleryRow1);
  renderGalleryRow("galleryTrack2", data.galleryRow2);

  // About Me — split into words for scroll-driven illumination
  const aboutCopy = document.getElementById("aboutCopy");
  const decorChrome = document.getElementById("decorChrome");
  const decorFlower = document.getElementById("decorFlower");
  if (decorChrome && data.about.decorLeftTop) decorChrome.src = data.about.decorLeftTop;
  if (decorFlower && data.about.decorRightMid) decorFlower.src = data.about.decorRightMid;

  if (aboutCopy) {
    aboutCopy.innerHTML = data.about.paragraphs
      .map((para) => {
        const words = para
          .split(" ")
          .map((w) => `<span class="reveal-word">${w}</span>`)
          .join(" ");
        return `<p>${words}</p>`;
      })
      .join("");
  }

  // Skills & Design Tools (2D, 3D & AI Workflow)
  const skillsTitle = document.getElementById("skillsTitle");
  const skillsSubtitle = document.getElementById("skillsSubtitle");
  const skillsBento = document.getElementById("skillsBento");
  if (data.skills && skillsBento) {
    if (skillsTitle) skillsTitle.textContent = data.skills.heading;
    if (skillsSubtitle) skillsSubtitle.textContent = data.skills.subtitle;

    skillsBento.innerHTML = data.skills.groups
      .map((group) => {
        const toolsHtml = group.tools
          ? `
            <div class="tool-list">
              ${group.tools
                .map(
                  (tool) => `
                <div class="tool-item">
                  <div class="tool-item__icon" style="color: ${tool.color}; background: ${tool.bg}">
                    ${tool.code}
                  </div>
                  <div>
                    <div class="tool-item__name">${tool.name}</div>
                    <p class="tool-item__detail">${tool.detail}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `
          : "";

        const modelsHtml = group.models
          ? `
            <div class="ai-models">
              ${group.models
                .map(
                  (m) => `
                <span class="ai-pill">
                  <span class="ai-pill__spark" aria-hidden="true">✦</span>
                  <span>${m.name}</span>
                  <span class="ai-pill__tag">${m.tag}</span>
                </span>
              `
                )
                .join("")}
            </div>
          `
          : "";

        const capsHtml = group.capabilities
          ? `
            <div class="ai-caps">
              ${group.capabilities
                .map(
                  (c, idx) => `
                <div class="ai-cap">
                  <span class="ai-cap__num">0${idx + 1}</span>
                  <h4 class="ai-cap__title">${c.title}</h4>
                  <p class="ai-cap__detail">${c.detail}</p>
                </div>
              `
                )
                .join("")}
            </div>
          `
          : "";

        return `
          <article class="skill-card ${group.featured ? "skill-card--featured" : ""}">
            <div class="skill-card__top">
              <div>
                <div class="skill-card__badge">
                  <span class="skill-card__badge-dot" style="background: ${group.accent}"></span>
                  <span>${group.badge}</span>
                </div>
                <h3 class="skill-card__title">${group.title}</h3>
                <p class="skill-card__desc">${group.description}</p>
              </div>
              ${modelsHtml}
            </div>
            ${toolsHtml}
            ${capsHtml}
          </article>
        `;
      })
      .join("");
  }

  // Services 01 - 05
  const servicesList = document.getElementById("servicesList");
  if (servicesList) {
    servicesList.innerHTML = data.services
      .map(
        (s) => `
        <li class="service-item">
          <div class="service-item__num">${s.num}</div>
          <div class="service-item__body">
            <h3 class="service-item__title">${s.title}</h3>
            <p class="service-item__desc">${s.description}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  // Projects — Sticky Stacking Cards
  const projectsStack = document.getElementById("projectsStack");
  if (projectsStack) {
    projectsStack.innerHTML = data.projects
      .map(
        (proj, i) => `
        <article class="project-card" style="--stack-index: ${i}">
          <div class="project-card__head">
            <div class="project-card__meta">
              <span class="project-card__num">${proj.num}</span>
              <div>
                <h3 class="project-card__client">${proj.client}</h3>
                <p class="project-card__cat">${proj.category}</p>
              </div>
            </div>
            <button type="button" class="btn-outline-pill" data-open-project="${i}">
              ${proj.buttonText || "XEM DỰ ÁN"}
            </button>
          </div>

          <div class="project-card__bento">
            <button type="button" class="project-card__img-btn project-card__main" data-open-project="${i}" aria-label="Open ${proj.client} case study">
              <img src="${proj.images.main}" alt="${proj.client} main POD mockup" loading="lazy" decoding="async" />
            </button>
            <div class="project-card__side">
              <button type="button" class="project-card__img-btn project-card__sub" data-open-project="${i}" aria-label="Open ${proj.client} detail 1">
                <img src="${proj.images.sub1}" alt="${proj.client} detail mockup 1" loading="lazy" decoding="async" />
              </button>
              <button type="button" class="project-card__img-btn project-card__sub" data-open-project="${i}" aria-label="Open ${proj.client} detail 2">
                <img src="${proj.images.sub2}" alt="${proj.client} detail mockup 2" loading="lazy" decoding="async" />
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Contact & Footer Info
  const contactEmailLink = document.getElementById("contactEmailLink");
  if (contactEmailLink) {
    contactEmailLink.textContent = data.profile.email;
    contactEmailLink.href = `mailto:${data.profile.email}`;
  }

  const footerBrandText = document.getElementById("footerBrandText");
  if (footerBrandText) {
    footerBrandText.innerHTML = data.profile.brandName.replace(" ", "<br />");
  }

  const footerSocials = document.getElementById("footerSocials");
  if (footerSocials) {
    footerSocials.innerHTML = data.socials
      .map(
        (s) =>
          `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`
      )
      .join("");
  }

  const footerContact = document.getElementById("footerContact");
  if (footerContact) {
    footerContact.innerHTML = `
      <li><a href="mailto:${data.profile.email}">${data.profile.email}</a></li>
      <li>${data.profile.phone}</li>
      <li>${data.profile.location}</li>
    `;
  }

  const footerYear = document.getElementById("footerYear");
  const footerCopyrightName = document.getElementById("footerCopyrightName");
  if (footerYear) footerYear.textContent = new Date().getFullYear();
  if (footerCopyrightName) footerCopyrightName.textContent = data.profile.brandName;

  /* --------------------------------------------------------------------------
     2. MOBILE MENU
     -------------------------------------------------------------------------- */
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      navBurger.setAttribute("aria-expanded", String(!open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        navBurger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. SCROLL-DRIVEN ANIMATIONS (60fps rAF)
        - Top progress bar
        - About Me stroke-to-fill heading
        - About Me word-by-word illumination
        - Subtle 3D decor parallax
     -------------------------------------------------------------------------- */
  const progressBar = document.getElementById("scrollProgressBar");
  const aboutSection = document.getElementById("about");
  const aboutHeadingFill = document.getElementById("aboutHeadingFill");
  const revealWords = Array.from(document.querySelectorAll(".reveal-word"));
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

  let ticking = false;

  function updateScrollEffects() {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
    }

    // About Me stroke-to-fill + word reveal
    if (aboutSection) {
      const rect = aboutSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const rawProgress = (vh * 0.85 - rect.top) / (rect.height * 0.72);
      const progress = Math.max(0, Math.min(1, rawProgress));

      if (aboutHeadingFill) {
        const fillPct = Math.min(100, Math.max(0, progress * 155));
        aboutHeadingFill.style.setProperty("--fill-progress", `${fillPct}%`);
      }

      if (revealWords.length) {
        const litCount = Math.floor(progress * revealWords.length * 1.15);
        for (let i = 0; i < revealWords.length; i++) {
          if (i < litCount) {
            revealWords[i].classList.add("is-lit");
          } else {
            revealWords[i].classList.remove("is-lit");
          }
        }
      }
    }

    // Subtle parallax for floating 3D objects
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const speed = parseFloat(el.dataset.parallax || "0.1");
      const rect = el.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${-centerOffset * speed}px, 0)`;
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
  updateScrollEffects();

  // Services & Skills reveal observer
  const revealItems = document.querySelectorAll(".service-item, .skill-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((item, idx) => {
      item.style.transitionDelay = `${(idx % 5) * 60}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Hero Avatar gentle mouse parallax on desktop
  const heroAvatarWrap = document.getElementById("heroAvatarWrap");
  if (heroAvatarWrap && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroAvatarWrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }

  /* --------------------------------------------------------------------------
     4. PROJECT CASE STUDY MODAL & GALLERY LIGHTBOX
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("projectModal");
  const modalContent = document.getElementById("modalContent");

  function openModal(html) {
    if (!modal || !modalContent) return;
    modalContent.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const closeTrigger = e.target.closest("[data-close-modal]");
    if (closeTrigger) {
      closeModal();
      return;
    }

    const projBtn = e.target.closest("[data-open-project]");
    if (projBtn) {
      const idx = Number(projBtn.dataset.openProject);
      const proj = data.projects[idx];
      if (!proj) return;
      openModal(`
        <p class="modal__cat">${proj.num} · ${proj.category}</p>
        <h3 class="modal__title" id="modalTitle">${proj.client}</h3>
        <p class="modal__summary">${proj.summary}</p>
        <div class="modal__metrics">
          ${proj.metrics
            .map(
              (m) => `
            <div class="modal__metric">
              <div class="modal__metric-label">${m.label}</div>
              <div class="modal__metric-value">${m.value}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="modal__images">
          <img src="${proj.images.main}" alt="${proj.client} main preview" />
          <img src="${proj.images.sub1}" alt="${proj.client} mockup 2" />
          <img src="${proj.images.sub2}" alt="${proj.client} mockup 3" />
        </div>
      `);
      return;
    }

    const lightboxCard = e.target.closest("[data-lightbox-src]");
    if (lightboxCard) {
      const src = lightboxCard.dataset.lightboxSrc;
      const title = lightboxCard.dataset.lightboxTitle;
      const tag = lightboxCard.dataset.lightboxTag;
      openModal(`
        <p class="modal__cat">${tag}</p>
        <h3 class="modal__title" id="modalTitle">${title}</h3>
        <img class="modal__lightbox-img" src="${src}" alt="${title}" />
      `);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* --------------------------------------------------------------------------
     5. COPY EMAIL & CONTACT FORM
     -------------------------------------------------------------------------- */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 2800);
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.profile.email);
        showToast(`Đã sao chép ${data.profile.email}`);
      } catch {
        showToast(data.profile.email);
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        formStatus.classList.add("is-error");
        formStatus.textContent = "Vui lòng nhập đầy đủ họ tên, email hợp lệ và nội dung dự án.";
        return;
      }

      formStatus.classList.remove("is-error");
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "ĐANG GỬI...";

      const endpoint = data.profile.formspreeEndpoint;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { Accept: "application/json" }
          });
          if (res.ok) {
            formStatus.textContent = "Cảm ơn bạn! Tin nhắn đã được gửi — mình sẽ phản hồi sớm nhất.";
            contactForm.reset();
            showToast("Đã gửi tin nhắn!");
          } else {
            throw new Error("Submit failed");
          }
        } catch {
          formStatus.classList.add("is-error");
          formStatus.textContent = `Không gửi tự động được. Bạn vui lòng email trực tiếp tới ${data.profile.email}`;
        }
      } else {
        // Chế độ xem thử cho đến khi gắn Formspree endpoint
        await new Promise((r) => setTimeout(r, 450));
        formStatus.textContent = `Chế độ xem thử: đã nhận tin nhắn! (Gắn link Formspree miễn phí trong js/portfolio-data.js để nhận email thật khi publish.)`;
        contactForm.reset();
        showToast("Đã gửi tin nhắn xem thử ✨");
      }

      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = "GỬI TIN NHẮN";
    });
  }
})();
