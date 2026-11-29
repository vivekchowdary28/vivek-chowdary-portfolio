/* ============================================================
   VIVEK CHOWDARY — Portfolio interactions & rendering
   Renders sections from js/data.js, handles navigation,
   scroll reveals and micro-interactions.
   ============================================================ */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Render: academic timeline ---------- */
  const academics = window.ACADEMICS || [];
  const educationHighlight = document.getElementById("educationHighlight");
  const timeline = document.getElementById("timeline");
  const currentEducation = academics.find((entry) => entry.featured);
  if (educationHighlight && currentEducation) {
    educationHighlight.innerHTML = `
      <article class="education-highlight-card reveal" data-reveal>
        <div class="education-highlight-meta">
          <span class="education-current">${currentEducation.tag}</span>
          <span class="education-year">Admission year · ${currentEducation.year}</span>
        </div>
        <p class="education-institution">${currentEducation.org}</p>
        <h3>${currentEducation.title}</h3>
        <p class="education-description">${currentEducation.desc}</p>
      </article>`;
  }
  if (timeline && academics.length) {
    timeline.innerHTML = academics.filter((entry) => !entry.featured).map(
      (a) => `
      <div class="tl-item reveal" data-reveal>
        <div class="tl-year">${a.year}</div>
        <div class="tl-card">
          <h3>${a.title}</h3>
          <div class="tl-org">${a.org}</div>
          <p>${a.desc}</p>
          <span class="tl-tag">${a.tag}</span>
        </div>
      </div>`
    ).join("");
  }

  /* ---------- Render: featured + archive project cards ---------- */
  const statusPill = (status, label) => {
    const cls =
      status === "live" ? "status-live" : status === "experimental" ? "status-experimental" : "status-archived";
    return `<span class="status-pill ${cls}"><span class="status-dot" aria-hidden="true"></span>${label}</span>`;
  };

  const arrowSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const card = (p, small) => `
    <article class="project-card reveal" data-reveal>
      <div class="project-top">
        ${small ? "" : statusPill(p.status, p.statusLabel)}
        ${small ? statusPill(p.status, p.statusLabel) : ""}
      </div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="project-links">
        ${p.live ? `<a class="project-link" href="${p.live}" target="_blank" rel="noopener noreferrer">Live ${arrowSvg}</a>` : ""}
        ${p.repo ? `<a class="project-link" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub ${arrowSvg}</a>` : ""}
      </div>
    </article>`;

  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid && window.FEATURED) {
    featuredGrid.innerHTML = window.FEATURED.map((p) => card(p, false)).join("");
  }

  const projectGrid = document.getElementById("projectGrid");
  if (projectGrid && window.PROJECTS) {
    projectGrid.innerHTML = window.PROJECTS.map((p) => card(p, true)).join("");
  }

  /* ---------- Render: grouped technical skills ---------- */
  const skillGroups = document.getElementById("skillGroups");
  if (skillGroups && window.SKILL_GROUPS) {
    skillGroups.innerHTML = window.SKILL_GROUPS.map(
      (group) => `
      <article class="skill-group reveal" data-reveal>
        <h3>${group.title}</h3>
        <ul class="skill-list">
          ${group.skills.map((skill) => `
            <li class="skill-item">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-label">${skill.label}</span>
            </li>`).join("")}
        </ul>
      </article>`
    ).join("");
  }

  /* ---------- Render: current learning ---------- */
  const learningGrid = document.getElementById("learningGrid");
  if (learningGrid && window.LEARNING) {
    learningGrid.innerHTML = window.LEARNING.map(
      (item) => `
      <article class="learning-card reveal" data-reveal>
        <span class="learning-marker" aria-hidden="true"></span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="learning-label">Currently learning</span>
      </article>`
    ).join("");
  }

  /* ---------- Render: experience and mentorship ---------- */
  const experienceGrid = document.getElementById("experienceGrid");
  if (experienceGrid && window.EXPERIENCE) {
    experienceGrid.innerHTML = window.EXPERIENCE.map(
      (item) => `
      <article class="experience-card reveal" data-reveal>
        <div class="experience-period">${item.period}</div>
        <div class="experience-content">
          <span class="experience-type">${item.type}</span>
          <h3>${item.title}</h3>
          <p class="experience-organization">${item.organization}</p>
          <p class="experience-description">${item.desc}</p>
        </div>
      </article>`
    ).join("");
  }

  /* ---------- Render: marquee ---------- */
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack && window.SITE && window.SITE.marquee) {
    const seq = window.SITE.marquee.map((m) => `<span class="marquee-item"><i>✦</i>${m}</span>`).join("");
    marqueeTrack.innerHTML = seq + seq; // duplicated for seamless loop
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Contact dialog ---------- */
  const contactModal = document.getElementById("contactModal");
  const contactDialog = contactModal && contactModal.querySelector(".contact-dialog");
  const contactEmail = window.SITE && window.SITE.email;
  const contactEmailLink = document.getElementById("contactEmail");
  const emailAppLink = document.getElementById("emailAppLink");
  const gmailComposeLink = document.getElementById("gmailComposeLink");

  if (contactEmail) {
    if (contactEmailLink) {
      contactEmailLink.href = `mailto:${contactEmail}`;
      contactEmailLink.textContent = contactEmail;
    }
    if (emailAppLink) {
      emailAppLink.href = `mailto:${contactEmail}?subject=Let's%20Connect`;
    }
    if (gmailComposeLink) {
      const gmailUrl = new URL("https://mail.google.com/mail/");
      gmailUrl.searchParams.set("view", "cm");
      gmailUrl.searchParams.set("fs", "1");
      gmailUrl.searchParams.set("to", contactEmail);
      gmailUrl.searchParams.set("su", "Let's Connect");
      gmailUrl.searchParams.set(
        "body",
        "Hi Vivek,\nI came across your portfolio and would like to connect with you."
      );
      gmailComposeLink.href = gmailUrl.toString();
    }
  }

  if (contactModal && contactDialog) {
    const closeButton = contactModal.querySelector("[data-close-contact]");
    const openButtons = document.querySelectorAll("[data-open-contact]");
    let lastFocusedElement = null;
    let closeTimer = null;
    let copyTimer = null;

    const openContactModal = () => {
      if (closeTimer) window.clearTimeout(closeTimer);
      if (contactModal.hidden) lastFocusedElement = document.activeElement;
      contactModal.hidden = false;
      contactModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("contact-modal-open");

      requestAnimationFrame(() => {
        contactModal.classList.add("is-open");
        if (closeButton) {
          requestAnimationFrame(() => {
            if (!contactModal.hidden && contactModal.classList.contains("is-open")) closeButton.focus();
          });
        }
      });
    };

    const closeContactModal = () => {
      if (contactModal.hidden) return;
      contactModal.classList.remove("is-open");
      if (lastFocusedElement && lastFocusedElement.isConnected) lastFocusedElement.focus();

      if (closeTimer) window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (contactModal.classList.contains("is-open")) return;
        contactModal.hidden = true;
        contactModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("contact-modal-open");
      }, prefersReducedMotion ? 0 : 320);
    };

    openButtons.forEach((button) => button.addEventListener("click", openContactModal));
    if (closeButton) closeButton.addEventListener("click", closeContactModal);
    contactModal.addEventListener("click", (event) => {
      if (event.target === contactModal) closeContactModal();
    });

    contactModal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeContactModal();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        contactDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((element) => !element.hidden && element.getAttribute("aria-hidden") !== "true");
      if (!focusable.length) {
        event.preventDefault();
        contactDialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !contactDialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !contactDialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });

    const copyButton = document.getElementById("copyEmailButton");
    const copyStatus = document.getElementById("contactCopyStatus");
    if (copyButton && copyStatus && contactEmail) {
      copyButton.addEventListener("click", async () => {
        try {
          if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(contactEmail);
          } else {
            const temporaryInput = document.createElement("textarea");
            temporaryInput.value = contactEmail;
            temporaryInput.setAttribute("readonly", "");
            temporaryInput.style.position = "fixed";
            temporaryInput.style.opacity = "0";
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            let copied = false;
            try {
              copied = document.execCommand("copy");
            } finally {
              temporaryInput.remove();
            }
            if (!copied) throw new Error("Clipboard copy was not permitted.");
          }

          copyButton.classList.remove("has-error");
          copyButton.classList.add("is-copied");
          copyStatus.textContent = "Email copied!";
          if (copyTimer) window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(() => {
            copyButton.classList.remove("is-copied");
            copyStatus.textContent = "";
          }, 2400);
        } catch (error) {
          if (copyTimer) window.clearTimeout(copyTimer);
          copyButton.classList.remove("is-copied");
          copyButton.classList.add("has-error");
          copyStatus.textContent = "Copy failed. Select the email address above to copy it.";
          console.error("Could not copy the contact email.", error);
        }
      });
    }
  }

  /* ---------- Scroll reveals ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // small stagger for groups entering together
            setTimeout(() => entry.target.classList.add("is-visible"), Math.min(i * 70, 350));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Nav: scrolled state ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Nav: active section highlight ---------- */
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) =>
              l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const setMenu = (open) => {
    if (!mobileMenu || !navToggle) return;
    mobileMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      // stagger link entrances
      mobileMenu.querySelectorAll(".mobile-link").forEach((l, i) => {
        l.style.transitionDelay = `${90 + i * 55}ms`;
      });
    }
  };
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () =>
      setMenu(navToggle.getAttribute("aria-expanded") !== "true")
    );
    mobileMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setMenu(false))
    );
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ---------- Card spotlight (mouse-follow glow) ---------- */
  if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", (e) => {
      const cardEl = e.target.closest ? e.target.closest(".project-card") : null;
      if (cardEl) {
        const r = cardEl.getBoundingClientRect();
        cardEl.style.setProperty("--mx", `${e.clientX - r.left}px`);
        cardEl.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    });
  }

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let gx = window.innerWidth / 2, gy = window.innerHeight / 3, tx = gx, ty = gy, raf = null;
    const loop = () => {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      glow.style.left = gx + "px";
      glow.style.top = gy + "px";
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    loop();
  } else if (glow) {
    glow.style.display = "none";
  }
})();
