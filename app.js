"use strict";

function buildInquiryMailto(subject, body) {
  return `mailto:richard@richardampie.com?subject=${encodeURIComponent(subject.trim().replace(/[\r\n]+/g, " "))}&body=${encodeURIComponent(body.trim().replace(/\r?\n/g, "\r\n"))}`;
}

(() => {
  const { ui, projects, services, engineering, platformReview } = window.PORTFOLIO;
  const inquiryOptions = [platformReview, ...services, ...engineering, ...projects];
  let language = "en";
  let activeProject = null;
  let dialogTrigger = null;
  const dialog = document.querySelector("#project-dialog");
  const galleryDialog = document.querySelector("#gallery-dialog");
  let lockedScrollY = 0;
  let pendingScrollTarget = null;
  const nav = document.querySelector("#main-nav");
  const menu = document.querySelector(".menu-toggle");
  const themeToggle = document.querySelector("#theme-toggle");
  const draftForm = document.querySelector("#contact-draft");
  const draftSubject = document.querySelector("#inquiry-subject");
  const draftMessage = document.querySelector("#inquiry-message");
  let draftDefaults = {
    subject: ui.en["contact.subjectDefault"],
    body: ui.en["contact.prompt"],
  };
  let inquiryContext = null;

  function presentDialog(target) {
    target.hidden = false;
    target.showModal();
  }

  function lockScroll() {
    if (document.body.classList.contains("modal-open")) return;
    lockedScrollY = window.scrollY;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.paddingRight = gap > 0 ? `${gap}px` : "";
    document.body.classList.add("modal-open");
  }

  function scrollWithoutSmooth(action) {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    action();
    root.style.scrollBehavior = previous;
  }

  function unlockScrollIfIdle() {
    if (dialog.open || galleryDialog.open) return;
    if (!document.body.classList.contains("modal-open")) return;
    const y = lockedScrollY;
    const target = pendingScrollTarget;
    pendingScrollTarget = null;
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    document.body.style.paddingRight = "";
    scrollWithoutSmooth(() => {
      if (target?.isConnected) {
        target.scrollIntoView();
        if (target.id) {
          const url = new URL(location.href);
          url.hash = target.id;
          replaceSharedUrl(url);
        }
      } else window.scrollTo(0, y);
    });
  }

  const localized = (value) =>
    Array.isArray(value) ? value[language === "es" ? 0 : 1] : value;
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const tr = (key) => ui[language][key];

  function replaceSharedUrl(url) {
    if (location.protocol === "https:" || location.protocol === "http:") {
      history.replaceState(history.state, "", url);
    }
  }

  function updateInquiryDraft() {
    const title = inquiryContext && localized(inquiryContext.title);
    const subject = title ? tr("contact.subjectDefault") + " — " + title : tr("contact.subjectDefault");
    const opening = inquiryContext?.inquiry ? localized(inquiryContext.inquiry) : tr("contact.related");
    const body = title
      ? [tr("contact.contextGreeting"), opening, tr("contact.contextPrompt")].join("\n\n")
      : tr("contact.prompt");
    if (draftSubject.value === draftDefaults.subject) draftSubject.value = subject;
    if (draftMessage.value === draftDefaults.body) draftMessage.value = body;
    draftDefaults = { subject, body };
    const email = document.querySelector('.contact-actions a[href^="mailto:"]');
    email.href = title ? buildInquiryMailto(draftSubject.value, draftMessage.value) : "mailto:richard@richardampie.com";
  }

  function updateThemeControl() {
    const isDark = document.documentElement.dataset.theme === "dark";
    const label = tr(isDark ? "theme.light" : "theme.dark");
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    document.querySelector('meta[name="theme-color"]').content = isDark
      ? "#0a1324"
      : "#f6f8fc";
  }

  themeToggle.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("ra-theme-v2", next);
    } catch {
      /* Storage is optional. */
    }
    updateThemeControl();
  });

  function closeMenu() {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }

  // Native disclosures also work on touch and when JavaScript is unavailable.
  const toolsList = document.querySelector(".tech-list");
  let visibleTool = null;
  let pinnedTool = null;
  function closeTool() {
    if (visibleTool) visibleTool.open = false;
    visibleTool = null;
    pinnedTool = null;
  }
  function showTool(item) {
    if (visibleTool === item) return;
    closeTool();
    item.open = true;
    visibleTool = item;
  }
  toolsList.querySelectorAll("details").forEach((item) => {
    const trigger = item.querySelector("summary");
    item.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") showTool(item);
    });
    item.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && visibleTool === item && pinnedTool !== item && !item.matches(":focus-within")) closeTool();
    });
    trigger.addEventListener("focus", () => showTool(item));
    trigger.addEventListener("blur", () => {
      if (visibleTool === item) closeTool();
    });
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      if (pinnedTool === item) closeTool();
      else {
        showTool(item);
        pinnedTool = item;
      }
    });
  });
  document.addEventListener("pointerdown", (event) => {
    if (visibleTool && !visibleTool.contains(event.target)) closeTool();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeTool();
  });

  function showProject(id) {
    const p = projects.find((project) => project.id === id);
    if (!p) return;
    activeProject = id;
    const section = (key, field) =>
      `<section><h3>${escape(tr(key))}</h3><p>${escape(localized(p[field]))}</p></section>`;
    const reportLink = p.url || (!p.upcoming && p.img);
    const primaryAction = reportLink
      ? `<a class="button primary" href="${escape(reportLink)}" target="_blank" rel="noopener noreferrer">${escape(tr(p.url ? "project.open" : "gallery.preview"))}</a>`
      : `<span class="demo-status" aria-disabled="true" role="link">${escape(tr("gallery.soon"))}</span>`;
    const sourceNote = p.collection === "pillow-key"
      ? `<p class="case-source">${escape(tr("gallery.source"))}</p>` : "";
    document.querySelector("#dialog-content").innerHTML = `
      <img class="dialog-image" src="${escape(p.img)}" alt="${escape(localized(p.title))}">
      <div class="dialog-body"><p class="eyebrow">${escape(localized(p.tag))}</p>
      <h2 id="dialog-title">${escape(localized(p.title))}</h2>
      ${section("project.challenge", "question")}${section("project.approach", "approach")}${section("project.value", "value")}
      ${sourceNote}${p.sourceUrl ? `<p class="case-source"><a class="text-link" href="${escape(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">NYC Open Data ↗</a></p>` : ""}<div class="dialog-actions">${primaryAction}
      ${p.community ? `<a class="text-link" href="${escape(p.community)}" target="_blank" rel="noopener noreferrer">${escape(tr("project.community"))}</a>` : ""}</div>
      <a class="text-link case-inquiry" href="#contact-draft" data-inquiry="${escape(p.id)}">${escape(tr("case.inquire"))}</a></div>`;
    document
      .querySelector("#close-dialog")
      .setAttribute("aria-label", tr("project.close"));
    if (!dialog.open) {
      lockScroll();
      presentDialog(dialog);
    }
    const projectUrl = new URL(location.href);
    if (projectUrl.hash !== `#project-${id}`) {
      projectUrl.hash = `project-${id}`;
      replaceSharedUrl(projectUrl);
    }
  }

  function setLanguage(next, persist = true) {
    language = next === "es" ? "es" : "en";
    document.documentElement.lang = language;
    document.title = tr("meta.title");
    document.querySelector('meta[name="description"]').content =
      tr("meta.description");
    const cardImage = new URL(
      language === "es" ? "assets/social-card-es.png" : "assets/social-card-en.png",
      document.querySelector('link[rel="canonical"]').href,
    ).href;
    const headerCv = document.querySelector(".header-cv");
    headerCv.href =
      language === "es"
        ? "assets/Richard-Ampie-CV-ES.pdf"
        : "assets/Richard-Ampie-CV-EN.pdf";
    headerCv.lang = language;
    headerCv.hreflang = language;
    document.querySelectorAll("[data-checklist]").forEach((link) => {
      link.href =
        language === "es"
          ? "assets/Checklist-Auditoria-PowerBI-Fabric-ES.pdf"
          : "assets/PowerBI-Fabric-Audit-Checklist-EN.pdf";
      link.lang = language;
      link.hreflang = language;
    });
    for (const [field, value] of Object.entries({
      title: document.title,
      description: tr("meta.description"),
      image: cardImage,
      "image:alt": tr("meta.imageAlt"),
    })) {
      document.querySelector(`meta[property="og:${field}"]`).content = value;
      document.querySelector(`meta[name="twitter:${field}"]`).content = value;
    }
    document.querySelector('meta[property="og:locale"]').content =
      language === "es" ? "es_NI" : "en_US";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = tr(el.dataset.i18n);
      if (value !== undefined) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      el.setAttribute("aria-label", tr(el.dataset.i18nLabel));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.alt = tr(el.dataset.i18nAlt);
    });
    document.querySelectorAll("[data-project]").forEach((el) => {
      const p = projects.find((project) => project.id === el.dataset.project);
      el.textContent = localized(p[el.dataset.field]);
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      const projectButton = card.querySelector("[data-open-project]");
      if (!projectButton) return;
      const id = projectButton.dataset.openProject;
      const p = projects.find((project) => project.id === id);
      const previewLink = card.querySelector("a.project-image");
      if (previewLink) {
        const action = tr(p.url ? "project.open" : "gallery.preview");
        previewLink.setAttribute("aria-label", `${localized(p.title)} — ${action}`);
      }
      card.querySelector("img").alt = localized(p.title);
    });
    document.querySelectorAll("[data-service]").forEach((el) => {
      const s = services[Number(el.dataset.service)];
      const { field, item } = el.dataset;
      let value = s[field];
      if (field === "items") value = s.items[Number(item)];
      if (field === "proof") value = s.proof[Number(item)].label;
      el.textContent = localized(value);
    });
    document.querySelectorAll("[data-engineering]").forEach((el) => {
      const c = engineering.find((item) => item.id === el.dataset.engineering);
      const value =
        el.dataset.field === "flow"
          ? c.flow[Number(el.dataset.item)]
          : c[el.dataset.field];
      el.textContent = localized(value);
    });
    document
      .querySelector(".engineering-filters")
      .setAttribute(
        "aria-label",
        language === "es"
          ? "Filtrar casos de ingeniería"
          : "Filter engineering cases",
      );
    updateThemeControl();
    document
      .querySelectorAll("[data-lang]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.lang === language),
        ),
      );
    menu.setAttribute("aria-label", tr("menu"));
    nav.setAttribute("aria-label", language === "es" ? "Principal" : "Main");
    updateInquiryDraft();
    const greeting =
      language === "es"
        ? "Hola Richard, quisiera conversar sobre un proyecto de datos."
        : "Hi Richard, I would like to discuss a data project.";
    document.querySelector('a[href^="https://wa.me/"]').href =
      `https://wa.me/50576896537?text=${encodeURIComponent(greeting)}`;
    if (dialog.open && activeProject) showProject(activeProject);
    refreshGalleryCopy();
    if (persist) {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      replaceSharedUrl(url);
      try {
        localStorage.setItem("ra-language-v2", language);
      } catch {
        /* Storage is optional. */
      }
    }
  }

  document
    .querySelectorAll("[data-lang]")
    .forEach((button) =>
      button.addEventListener("click", () => setLanguage(button.dataset.lang)),
    );
  menu.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !menu.contains(event.target))
      closeMenu();
  });
  const desktopMedia = matchMedia("(min-width: 1051px)");
  desktopMedia.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    if (typeof dialog.showModal === "function") trigger.setAttribute("aria-haspopup", "dialog");
  });
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-project]");
    if (!trigger || typeof dialog.showModal !== "function") return;
    if (trigger.matches("a") && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    dialogTrigger = trigger;
    showProject(trigger.dataset.openProject);
    dialog.scrollTop = 0;
  });
  document.querySelectorAll("[data-open-service]").forEach((link) => {
    if (typeof dialog.showModal !== "function") return;
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-controls", dialog.id);
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const body = document.querySelector(link.hash).firstElementChild.cloneNode(true);
      body.querySelector("h2").id = "dialog-title";
      document.querySelector("#dialog-content").replaceChildren(body);
      document.querySelector("#close-dialog").setAttribute("aria-label", tr("services.close"));
      dialogTrigger = link;
      activeProject = null;
      lockScroll();
      presentDialog(dialog);
      dialog.scrollTop = 0;
    });
  });
  document
    .querySelector("#close-dialog")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!dialog.open) dialog.hidden = true;
    const closedId = activeProject;
    activeProject = null;
    if (closedId && !pendingScrollTarget && location.hash === `#project-${closedId}`) {
      const url = new URL(location.href);
      url.hash = galleryDialog.open ? "gallery" : "";
      replaceSharedUrl(url);
    }
    unlockScrollIfIdle();
    if (dialogTrigger?.isConnected) dialogTrigger.focus({ preventScroll: true });
  });

  const gallery = document.querySelector("#business-cases");
  const cards = [...gallery.querySelectorAll(".project-card")];
  const topic = document.querySelector("#project-topic");
  const collection = document.querySelector("#project-collection");
  const resetFilters = document.querySelector("#reset-project-filters");
  const openGalleryButton = document.querySelector("#open-full-gallery");
  const galleryGrid = document.querySelector("#gallery-grid");
  const galleryEmpty = document.querySelector("#no-project-matches");
  const count = galleryDialog.querySelector("[data-count]");
  const selectionSize = 6;
  const shared = new URLSearchParams(location.search);

  function cardMatchesFilters(card) {
    const topics = (card.dataset.topics || "").split(" ");
    const collections = (card.dataset.collections || "").split(" ");
    return (topic.value === "all" || topics.includes(topic.value)) &&
      (collection.value === "all" || collections.includes(collection.value));
  }

  function showFeatured() {
    cards.forEach((card, index) => {
      card.hidden = index >= selectionSize;
    });
  }

  function applyModalFilters() {
    const modalCards = [...galleryGrid.querySelectorAll(".project-card")];
    const matches = modalCards.filter(cardMatchesFilters);
    modalCards.forEach((card) => {
      card.hidden = !matches.includes(card);
    });
    count.textContent = String(matches.length);
    const label = count.nextElementSibling;
    label.dataset.i18n = matches.length === 1 ? "gallery.single" : "gallery.count";
    label.textContent = tr(label.dataset.i18n);
    resetFilters.hidden = topic.value === "all" && collection.value === "all";
    galleryEmpty.hidden = matches.length > 0;
  }

  function refreshGalleryCopy() {
    const total = cards.length;
    const cue = tr(total === 1 ? "gallery.moreCueSingle" : "gallery.moreCue").replace("{n}", String(total));
    const cueNode = document.querySelector("[data-gallery-cue]");
    const badge = document.querySelector("[data-gallery-total]");
    if (cueNode) cueNode.textContent = cue;
    if (badge) badge.textContent = String(total);
    if (galleryDialog.open) applyModalFilters();
  }

  function writeGalleryUrl() {
    const url = new URL(location.href);
    if (!url.hash.startsWith("#project-")) url.hash = "gallery";
    for (const [key, select] of [["topic", topic], ["collection", collection]]) {
      if (select.value === "all") url.searchParams.delete(key);
      else url.searchParams.set(key, select.value);
    }
    replaceSharedUrl(url);
  }

  function populateGallery() {
    galleryGrid.replaceChildren(...cards.map((card) => {
      const clone = card.cloneNode(true);
      clone.removeAttribute("id");
      clone.hidden = false;
      return clone;
    }));
  }

  function openGallery() {
    if (typeof galleryDialog.showModal !== "function") return;
    if (!galleryDialog.open) {
      populateGallery();
      applyModalFilters();
      lockScroll();
      presentDialog(galleryDialog);
    } else applyModalFilters();
    writeGalleryUrl();
  }

  function projectIdFromHash(hash) {
    const match = /^#project-([a-z0-9-]+)$/.exec(hash || "");
    if (!match) return "";
    return projects.some((project) => project.id === match[1]) ? match[1] : "";
  }

  function openLinkedProject(id) {
    const index = cards.findIndex((card) => card.id === `project-${id}`);
    if (index < 0) return;
    const card = cards[index];
    if (galleryDialog.open) {
      if (!cardMatchesFilters(card)) {
        topic.value = "all";
        collection.value = "all";
      }
      openGallery();
      const clone = galleryDialog.querySelector(`[data-open-project="${CSS.escape(id)}"]`);
      clone?.closest(".project-card")?.scrollIntoView({ block: "nearest" });
      dialogTrigger = clone || card.querySelector("[data-open-project]");
    } else dialogTrigger = card.hidden ? openGalleryButton : card.querySelector("[data-open-project]");
    showProject(id);
    dialog.scrollTop = 0;
  }

  for (const [key, select] of [["topic", topic], ["collection", collection]]) {
    const value = shared.get(key);
    if ([...select.options].some((option) => option.value === value)) select.value = value;
  }
  [topic, collection].forEach((select) => select.addEventListener("change", () => {
    writeGalleryUrl();
    applyModalFilters();
  }));
  resetFilters.addEventListener("click", () => {
    topic.value = collection.value = "all";
    writeGalleryUrl();
    applyModalFilters();
    topic.focus();
  });
  document.querySelector("#close-gallery").addEventListener("click", () => galleryDialog.close());
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog.addEventListener("close", () => {
    if (!galleryDialog.open) galleryDialog.hidden = true;
    galleryGrid.replaceChildren();
    const url = new URL(location.href);
    url.searchParams.delete("topic");
    url.searchParams.delete("collection");
    if (url.hash === "#gallery") url.hash = "";
    replaceSharedUrl(url);
    unlockScrollIfIdle();
  });
  window.addEventListener("beforeprint", () => {
    if (galleryDialog.open) galleryDialog.close();
  });
  if (typeof galleryDialog.showModal === "function") {
    showFeatured();
    openGalleryButton.hidden = false;
    openGalleryButton.addEventListener("click", () => openGallery());
  }

  document.querySelectorAll("[data-engineering-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.engineeringFilter;
      document.querySelectorAll("[data-engineering-group]").forEach((card) => {
        card.hidden =
          group !== "all" && card.dataset.engineeringGroup !== group;
      });
      document.querySelectorAll("[data-engineering-filter]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
  });

  function revealCase(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.matches("details.case-detail")) return;
    if (target.closest("[hidden]")) document.querySelector('[data-engineering-filter="all"]').click();
    target.open = true;
    return target;
  }
  function syncSharedHash() {
    const linked = projectIdFromHash(location.hash);
    if (linked) {
      if (!dialog.open || activeProject !== linked) openLinkedProject(linked);
      return;
    }
    if (location.hash === "#gallery") {
      if (!galleryDialog.open) openGallery();
      if (dialog.open && activeProject) {
        dialogTrigger = null;
        dialog.close();
      }
      return;
    }
    const target = revealCase(location.hash);
    if (target) {
      if (dialog.open && activeProject) {
        dialogTrigger = null;
        dialog.close();
      }
      if (galleryDialog.open) galleryDialog.close();
      target.scrollIntoView();
      return;
    }
    if (dialog.open && activeProject) {
      dialogTrigger = null;
      dialog.close();
    }
  }
  window.addEventListener("hashchange", syncSharedHash);
  if (projectIdFromHash(location.hash)) openLinkedProject(projectIdFromHash(location.hash));
  else {
    const caseTarget = revealCase(location.hash);
    if (caseTarget) caseTarget.scrollIntoView();
    else if (location.hash === "#gallery" || topic.value !== "all" || collection.value !== "all") openGallery();
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const key = link.dataset.inquiry;
    if (!key) {
      if (!event.defaultPrevented && link.hash && link.origin === location.origin && link.pathname === location.pathname) {
        const target = revealCase(link.hash);
        if (target && (dialog.open || galleryDialog.open)) {
          event.preventDefault();
          pendingScrollTarget = target;
          dialogTrigger = null;
          if (galleryDialog.open) galleryDialog.close();
          if (dialog.open) dialog.close();
          requestAnimationFrame(() => target.querySelector("summary").focus({ preventScroll: true }));
        }
      }
      return;
    }
    inquiryContext = inquiryOptions.find(option => option.id === key);
    if (!inquiryContext) return;
    event.preventDefault();
    pendingScrollTarget = document.querySelector("#contact-draft");
    dialogTrigger = null;
    if (galleryDialog.open) galleryDialog.close();
    if (dialog.open) dialog.close();
    updateInquiryDraft();
    if (!dialog.open && !galleryDialog.open) unlockScrollIfIdle();
    requestAnimationFrame(() => draftSubject.focus({ preventScroll: true }));
  });
  draftForm.addEventListener("input", () => {
    if (inquiryContext) document.querySelector('.contact-actions a[href^="mailto:"]').href = buildInquiryMailto(draftSubject.value, draftMessage.value);
  });

  draftForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.assign(
      buildInquiryMailto(draftSubject.value, draftMessage.value),
    );
  });

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem("ra-language-v2");
  } catch {
    /* Defaults to English. */
  }
  const sharedLanguage = shared.get("lang");
  setLanguage(["en", "es"].includes(sharedLanguage) ? sharedLanguage : savedLanguage || "en", false);

  // Scroll feedback is visual only; it never stores visitor activity.
  const headerLinks = [...nav.querySelectorAll('a[href^="#"]')]
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute("href")),
    }))
    .filter((item) => item.section);
  let scrollFramePending = false;
  function updateReadingState() {
    if (document.body.classList.contains("modal-open")) return;
    const available = document.documentElement.scrollHeight - innerHeight;
    const progress =
      available > 0 ? Math.min(1, Math.max(0, scrollY / available)) : 0;
    let current;
    let nearestTop = -Infinity;
    headerLinks.forEach((item) => {
      const top = item.section.getBoundingClientRect().top;
      if (top <= 160 && top > nearestTop) {
        current = item;
        nearestTop = top;
      }
    });
    document.documentElement.style.setProperty(
      "--reading-progress",
      String(progress),
    );
    headerLinks.forEach((item) => {
      if (item === current) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    });
    scrollFramePending = false;
  }
  addEventListener(
    "scroll",
    () => {
      if (!scrollFramePending) {
        scrollFramePending = true;
        requestAnimationFrame(updateReadingState);
      }
    },
    { passive: true },
  );
  updateReadingState();

  if (
    "IntersectionObserver" in window &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 35px 0px" },
    );
    document
      .querySelectorAll(
        ".section-heading, .metrics-grid, .offer-grid, .engineering-grid, .recognition, .project-grid, .about-grid, .cert-grid, .contact-grid, .flagship-offer, .psr-grid, .triggers, .lead-magnet, .faq-list, .solo-callout, .service-ladder",
      )
      .forEach((element) => {
        if (element.closest("#gallery-dialog")) return;
        element.classList.add("reveal-item");
        revealObserver.observe(element);
      });
  }
})();
