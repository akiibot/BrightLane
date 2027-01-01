(function () {
  "use strict";

  var site = window.BRIGHTLANE || {};
  var services = site.services || [];
  var projects = site.projects || [];

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function lineText(className, lines) {
    var node = element("span", className);
    lines.forEach(function (line, index) {
      if (index) node.appendChild(document.createElement("br"));
      node.appendChild(document.createTextNode(line));
    });
    return node;
  }

  function renderNavigation() {
    var nav = document.getElementById("site-nav");
    if (!nav || !site.navigation) return;
    nav.replaceChildren();
    site.navigation.forEach(function (item) {
      var link = element("a", "", item.label);
      link.href = item.href;
      nav.appendChild(link);
    });
    var cta = element("a", "nav-cta", "Let’s talk ");
    cta.href = "#contact";
    cta.appendChild(element("span", "", "↗"));
    cta.lastChild.setAttribute("aria-hidden", "true");
    nav.appendChild(cta);
  }

  function makeService(item) {
    var article = element("article", "service-item service-" + item.span + " reveal");
    var top = element("div", "service-top");
    top.appendChild(element("span", "service-number", item.number));
    top.appendChild(element("span", "service-mark", item.mark));
    var title = element("h3", "service-title", item.title);
    var description = element("p", "service-description", item.description);
    var bottom = element("div", "service-bottom");
    bottom.appendChild(element("span", "service-line"));
    bottom.appendChild(element("span", "service-arrow", "↗"));
    article.appendChild(top);
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(bottom);
    return article;
  }

  function renderServices() {
    var list = document.getElementById("services-list");
    var select = document.getElementById("service-select");
    if (!list) return;
    // The HTML holds a static copy of the options for visitors without JavaScript.
    while (select.options.length > 1) select.remove(1);
    services.forEach(function (item) {
      list.appendChild(makeService(item));
      var option = document.createElement("option");
      option.value = item.title;
      option.textContent = item.title;
      select.appendChild(option);
    });
    select.appendChild(element("option", "", "Not sure yet"));
  }

  function renderPrinciples() {
    var list = document.getElementById("principles-list");
    if (!list) return;
    (site.principles || []).forEach(function (item) {
      var article = element("article", "principle-item reveal");
      article.appendChild(element("span", "principle-number", item.number));
      article.appendChild(element("h3", "", item.title));
      article.appendChild(element("p", "", item.description));
      list.appendChild(article);
    });
  }

  function renderTimeline() {
    var timeline = document.getElementById("timeline");
    if (!timeline) return;
    (site.process || []).forEach(function (item) {
      var article = element("article", "timeline-step reveal");
      var marker = element("div", "timeline-marker");
      marker.appendChild(element("span", "timeline-number", item.number));
      marker.appendChild(element("span", "timeline-dot"));
      article.appendChild(marker);
      article.appendChild(element("h3", "", item.title));
      article.appendChild(element("p", "", item.description));
      timeline.appendChild(article);
    });
  }

  function makeProject(project, index) {
    var article = element("article", "project-card project-" + project.type + " project-tone-" + project.color + " reveal");
    article.dataset.category = project.category;
    var visual = element("div", "project-visual");
    var visualTop = element("div", "project-visual-top");
    visualTop.appendChild(element("span", "concept-stamp", "Concept study"));
    visualTop.appendChild(element("span", "project-serial", "BL / 0" + (index + 1)));
    visual.appendChild(visualTop);

    var art = element("div", "project-art project-art-" + project.type);
    if (project.type === "identity") {
      art.appendChild(element("span", "identity-orb"));
      art.appendChild(lineText("identity-word", ["form", "& field"]));
      art.appendChild(element("span", "identity-line"));
      art.appendChild(element("span", "identity-small", "OBJECTS FOR SLOWER DAYS"));
    } else if (project.type === "social") {
      art.appendChild(element("span", "social-sun"));
      art.appendChild(element("span", "social-stem"));
      art.appendChild(lineText("social-copy", ["A little", "more green."]));
      art.appendChild(element("span", "social-tag", "GROW WITH IT  /  01"));
    } else if (project.type === "website") {
      var browser = element("div", "website-window");
      var browserBar = element("div", "window-bar");
      browserBar.appendChild(element("i")); browserBar.appendChild(element("i")); browserBar.appendChild(element("i"));
      browser.appendChild(browserBar);
      browser.appendChild(lineText("window-word", ["COMMON", "GROUND"]));
      browser.appendChild(element("span", "window-button", "GOOD COFFEE, GOOD COMPANY"));
      browser.appendChild(element("span", "window-cup"));
      art.appendChild(browser);
    } else if (project.type === "campaign") {
      art.appendChild(element("span", "campaign-sun"));
      art.appendChild(element("span", "campaign-hill hill-one"));
      art.appendChild(element("span", "campaign-hill hill-two"));
      art.appendChild(lineText("campaign-copy", ["Out there,", "is where."]));
      art.appendChild(element("span", "campaign-label", "A FIELD NOTE / 01"));
    } else {
      art.appendChild(element("span", "content-disc disc-one"));
      art.appendChild(element("span", "content-disc disc-two"));
      art.appendChild(element("span", "content-disc disc-three"));
      art.appendChild(lineText("content-word", ["Listen", "closely."]));
      art.appendChild(element("span", "content-label", "SOUND HAS A SHAPE"));
    }
    visual.appendChild(art);
    var info = element("div", "project-info");
    var text = element("div", "project-text");
    text.appendChild(element("p", "project-category", project.category));
    text.appendChild(element("h3", "", project.title));
    text.appendChild(element("p", "project-subtitle", project.subtitle));
    var open = element("button", "project-open", "View concept ↗");
    open.type = "button";
    open.dataset.openProject = project.id;
    open.setAttribute("aria-label", "View fictional concept study: " + project.title);
    info.appendChild(text);
    info.appendChild(open);
    article.appendChild(visual);
    article.appendChild(info);
    return article;
  }

  function renderProjects(category) {
    var grid = document.getElementById("work-grid");
    if (!grid) return;
    grid.replaceChildren();
    var count = 0;
    projects.forEach(function (project, index) {
      if (category && category !== "All" && project.category !== category) return;
      grid.appendChild(makeProject(project, index));
      count += 1;
    });
    var status = document.getElementById("work-filter-status");
    if (status) status.textContent = category && category !== "All"
      ? "Showing " + count + " fictional concept study for " + category + "."
      : "Showing all " + count + " fictional concept studies.";
    observeReveals(grid);
  }

  function renderFilters() {
    var filters = document.getElementById("work-filters");
    if (!filters) return;
    var categories = ["All"].concat(site.projectCategories || []);
    categories.forEach(function (category, index) {
      var button = element("button", "filter-button" + (index === 0 ? " is-active" : ""), category);
      button.type = "button";
      button.dataset.filter = category;
      button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
      filters.appendChild(button);
    });
    filters.addEventListener("click", function (event) {
      var button = event.target.closest("[data-filter]");
      if (!button) return;
      filters.querySelectorAll(".filter-button").forEach(function (item) {
        var active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderProjects(button.dataset.filter);
    });
  }

  function setupDialog() {
    var dialog = document.getElementById("project-dialog");
    var close = dialog.querySelector(".dialog-close");
    var title = document.getElementById("dialog-title");
    var category = document.getElementById("dialog-category");
    var description = document.getElementById("dialog-description");
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-project]");
      if (!trigger) return;
      var project = projects.find(function (item) { return item.id === trigger.dataset.openProject; });
      if (!project) return;
      title.textContent = project.title;
      category.textContent = project.category + " · Fictional demonstration";
      description.textContent = project.description;
      dialog.showModal();
    });
    close.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    document.getElementById("dialog-contact").addEventListener("click", function () { dialog.close(); });
  }

  function setupNavigation() {
    var header = document.getElementById("site-header");
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    var navLinks = nav.querySelectorAll("a");
    var background = document.querySelectorAll("main, .site-footer, .skip-link, .site-header .brand-lockup");
    function setBackgroundInert(value) {
      background.forEach(function (node) { node.inert = value; });
    }
    function closeMenu() {
      setBackgroundInert(false);
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      setBackgroundInert(open);
    });
    window.matchMedia("(max-width: 760px)").addEventListener("change", function (event) {
      if (!event.matches) closeMenu();
    });
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });
    function updateHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
    if ("IntersectionObserver" in window) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      navLinks.forEach(function (link) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) sectionObserver.observe(target);
      });
    }
  }

  function setupGrid() {
    document.querySelectorAll(".grid-surface").forEach(function (surface) {
      surface.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        var bounds = surface.getBoundingClientRect();
        surface.style.setProperty("--pointer-x", (event.clientX - bounds.left) + "px");
        surface.style.setProperty("--pointer-y", (event.clientY - bounds.top) + "px");
        surface.classList.add("pointer-active");
      });
      surface.addEventListener("pointerleave", function () { surface.classList.remove("pointer-active"); });
    });
  }

  function observeReveals(root) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    var button = document.getElementById("submit-button");
    var endpoint = site.company && site.company.contactEndpoint;
    // Use the custom messages when scripts run; native validation covers the no-JS case.
    form.noValidate = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.className = "form-status";
      status.textContent = "";
      var invalid = Array.prototype.find.call(form.elements, function (field) {
        return field.willValidate && !field.checkValidity();
      });
      if (invalid) {
        invalid.focus();
        status.classList.add("is-error");
        status.textContent = invalid.validationMessage || "Please check this field and try again.";
        return;
      }
      if (!endpoint) {
        status.classList.add("is-error");
        status.textContent = "No message was sent. Form delivery needs an email service or endpoint before enquiries can be received.";
        return;
      }
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.innerHTML = "Sending… <span aria-hidden=\"true\">↗</span>";
      status.textContent = "Sending your enquiry…";
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      }).then(function (response) {
        if (!response.ok) throw new Error("The enquiry could not be sent.");
        form.reset();
        status.className = "form-status is-success";
        status.textContent = "Thank you. Your enquiry has been sent.";
      }).catch(function () {
        status.className = "form-status is-error";
        status.textContent = "We couldn’t send your enquiry right now. Please try again later.";
      }).finally(function () {
        button.disabled = false;
        button.removeAttribute("aria-busy");
        button.innerHTML = "Send enquiry <span aria-hidden=\"true\">↗</span>";
      });
    });
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("invalid", function () {
        field.closest("label").classList.add("has-error");
      });
      field.addEventListener("input", function () { field.closest("label").classList.remove("has-error"); });
      field.addEventListener("change", function () { field.closest("label").classList.remove("has-error"); });
    });
  }

  function setupSeoAndFooter() {
    var company = site.company || {};
    var seo = site.seo || {};
    document.getElementById("current-year").textContent = new Date().getFullYear();
    document.getElementById("footer-company-name").textContent = company.name || "Brightlane Creative";
    document.getElementById("brand-tagline").textContent = company.tagline || "Ideas into Impact.";
    var footerSummary = document.querySelector(".footer-brand > p");
    if (footerSummary && company.summary) footerSummary.textContent = company.summary;
    if (seo.title) document.title = seo.title;
    if (seo.description) document.querySelector('meta[name="description"]').content = seo.description;
    if (seo.ogTitle) document.querySelector('meta[property="og:title"]').content = seo.ogTitle;
    if (seo.ogDescription) document.querySelector('meta[property="og:description"]').content = seo.ogDescription;
    var siteUrl = site.company && site.company.siteUrl;
    if (siteUrl) {
      var canonical = document.createElement("link");
      canonical.rel = "canonical";
      canonical.href = siteUrl.replace(/\/$/, "") + "/";
      document.head.appendChild(canonical);
      var image = document.querySelector('meta[property="og:image"]');
      image.content = siteUrl.replace(/\/$/, "") + "/assets/social-preview.png";
    }
    var socials = site.company && site.company.socialLinks;
    if (socials && socials.length) {
      var column = document.getElementById("footer-social");
      column.querySelector("p").remove();
      socials.forEach(function (item) {
        var link = element("a", "", item.label);
        link.href = item.url;
        link.rel = "noopener noreferrer";
        link.target = "_blank";
        column.appendChild(link);
      });
    }
  }

  renderNavigation();
  renderServices();
  renderPrinciples();
  renderTimeline();
  renderFilters();
  renderProjects("All");
  setupDialog();
  setupNavigation();
  setupGrid();
  setupForm();
  setupSeoAndFooter();
  observeReveals(document);
})();
