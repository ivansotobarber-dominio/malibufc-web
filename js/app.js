(() => {
  "use strict";

  const config = window.MALIBU_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const text = (value, fallback = "") => String(value ?? fallback);

  const setDisabledLink = (link, label) => {
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.removeAttribute("rel");
    link.classList.add("button-disabled");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    if (label) link.textContent = label;
  };

  if (config.siteReady !== true) {
    const status = document.createElement("aside");
    status.className = "site-status";
    status.setAttribute("role", "status");
    status.textContent = "Web en preparación. La identidad visual y las fotografías son oficiales; los contactos, precios y condiciones todavía no están confirmados.";
    document.body.prepend(status);
  }

  const hero = $(".hero");
  const heroInteraction = $(".hero-interaction");
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia?.("(pointer: fine)").matches;
  if (hero && heroInteraction && !prefersReducedMotion && finePointer) {
    const ball = $(".hero-ball", heroInteraction);
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;
    let frame = 0;
    let lastRipple = 0;

    const animateBall = () => {
      currentX += (targetX - currentX) * .18;
      currentY += (targetY - currentY) * .18;
      ball.style.transform = `translate3d(${currentX - 22}px, ${currentY - 22}px, 0) rotate(${currentX * .08}deg)`;
      if (active || Math.abs(targetX - currentX) > .5 || Math.abs(targetY - currentY) > .5) {
        frame = window.requestAnimationFrame(animateBall);
      } else {
        frame = 0;
      }
    };

    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      heroInteraction.style.setProperty("--trail-x", `${targetX}px`);
      heroInteraction.style.setProperty("--trail-y", `${targetY}px`);
      heroInteraction.classList.add("is-active");
      active = true;
      if (!frame) frame = window.requestAnimationFrame(animateBall);

      const now = performance.now();
      if (now - lastRipple > 85) {
        lastRipple = now;
        const ripple = document.createElement("span");
        ripple.className = "hero-ripple";
        ripple.style.left = `${targetX}px`;
        ripple.style.top = `${targetY}px`;
        heroInteraction.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 850);
      }
    });

    hero.addEventListener("pointerleave", () => {
      active = false;
      heroInteraction.classList.remove("is-active");
    });
  }

  const cleanPhone = text(config.whatsappNumber).replace(/\D/g, "");
  const hasWhatsApp = cleanPhone.length >= 7 && cleanPhone.length <= 15;

  const buildWhatsAppUrl = (message) => {
    if (!hasWhatsApp) return "";
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  const menuButton = $(".menu-button");
  const mainNav = $(".main-nav");
  const closeMenu = () => {
    if (!menuButton || !mainNav) return;
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    $$("a", mainNav).forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const seasonLabel = $("#season-label");
  if (seasonLabel) {
    seasonLabel.textContent = config.season ? `Temporada ${text(config.season)}` : "Temporada pendiente de confirmar";
  }

  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const squadContent = $("#squad-content");
  if (squadContent) {
    const squad = config.squad || {};
    const players = Array.isArray(squad.players) ? squad.players.filter((player) => player.published === true) : [];

    if (squad.published !== true || !players.length) {
      const notice = document.createElement("div");
      notice.className = "squad-pending";
      const copy = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = "Plantilla en preparación";
      const paragraph = document.createElement("p");
      paragraph.textContent = "Faltan confirmar los jugadores que pueden publicarse y sus autorizaciones de imagen.";
      copy.append(heading, paragraph);
      const badge = document.createElement("span");
      badge.textContent = "Datos pendientes";
      notice.append(copy, badge);
      squadContent.appendChild(notice);

      const lines = ["Porteros", "Defensas", "Centrocampistas", "Delanteros"];
      const placeholderGrid = document.createElement("div");
      placeholderGrid.className = "squad-placeholder-grid";
      lines.forEach((line) => {
        const card = document.createElement("article");
        card.className = "squad-line-card";
        const number = document.createElement("span");
        number.textContent = "—";
        const name = document.createElement("strong");
        name.textContent = line;
        const detail = document.createElement("small");
        detail.textContent = "Jugadores por confirmar";
        card.append(number, name, detail);
        placeholderGrid.appendChild(card);
      });
      squadContent.appendChild(placeholderGrid);
    } else if (squad.namesOnly === true) {
      const section = document.createElement("section");
      section.className = "squad-group squad-names-only";
      const heading = document.createElement("h3");
      heading.textContent = "Jugadores";
      const list = document.createElement("ul");
      list.className = "squad-name-list";
      [...players].sort((a, b) => Number(a.number || 999) - Number(b.number || 999)).forEach((player) => {
        const item = document.createElement("li");
        const number = player.number ? `#${text(player.number)} ` : "";
        const position = player.position ? ` · ${text(player.position)}` : "";
        item.textContent = `${number}${text(player.name, "Jugador")}${position}`;
        list.appendChild(item);
      });
      section.append(heading, list);
      squadContent.appendChild(section);
    } else {
      const groups = ["Porteros", "Defensas", "Centrocampistas", "Delanteros"];
      groups.forEach((group) => {
        const groupPlayers = players.filter((player) => text(player.group) === group);
        if (!groupPlayers.length) return;
        const section = document.createElement("section");
        section.className = "squad-group";
        const heading = document.createElement("h3");
        heading.textContent = group;
        const grid = document.createElement("div");
        grid.className = "squad-grid";
        groupPlayers.forEach((player) => {
          const card = document.createElement("article");
          card.className = "player-card";
          const image = document.createElement("img");
          image.src = text(player.image, "/assets/images/club/escudo-malibu-fc.png");
          image.alt = text(player.name, "Jugador del Malibú FC");
          image.loading = "lazy";
          const data = document.createElement("div");
          const number = document.createElement("span");
          number.textContent = text(player.number, "—");
          const name = document.createElement("strong");
          name.textContent = text(player.name);
          const position = document.createElement("small");
          position.textContent = text(player.position);
          data.append(number, name, position);
          card.append(image, data);
          grid.appendChild(card);
        });
        section.append(heading, grid);
        squadContent.appendChild(section);
      });
    }
  }

  const calendarGrid = $("#calendar-grid");
  if (calendarGrid) {
    const calendar = config.calendar || {};
    const events = Array.isArray(calendar.events) ? calendar.events : [];
    if (!events.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "El calendario se publicará cuando estén confirmados los próximos partidos.";
      calendarGrid.appendChild(empty);
    } else {
      // Los identificadores se conservan al reprogramar; ordenar por fecha real.
      [...events].sort((a, b) => new Date(a.dateISO || '9999-12-31') - new Date(b.dateISO || '9999-12-31')).forEach((event) => {
        const card = document.createElement("article");
        card.className = "match-card";

        const meta = document.createElement("div");
        meta.className = "match-meta";
        const date = document.createElement("strong");
        date.textContent = text(event.dateLabel, "Fecha por confirmar");
        const competition = document.createElement("span");
        competition.textContent = text(event.competition);
        meta.append(date, competition);
        if (event.statusLabel) {
          const status = document.createElement("span");
          status.className = "match-status";
          status.textContent = text(event.statusLabel);
          meta.appendChild(status);
        }

        const match = document.createElement("div");
        match.className = "match-teams";
        [event.home, event.away].forEach((teamName, index) => {
          const team = document.createElement("div");
          if (text(teamName).toLowerCase().includes("malibú")) {
            const crest = document.createElement("img");
            crest.src = "/assets/images/club/escudo-malibu-fc.png";
            crest.alt = "";
            team.appendChild(crest);
          }
          const name = document.createElement("strong");
          name.textContent = text(teamName);
          team.appendChild(name);
          match.appendChild(team);
          if (index === 0) {
            const versus = document.createElement("span");
            versus.className = "match-versus";
            versus.textContent = text(event.resultLabel, "VS");
            if (event.resultLabel) versus.classList.add("match-result");
            match.appendChild(versus);
          }
        });

        const footer = document.createElement("div");
        footer.className = "match-footer";
        const venue = document.createElement("span");
        venue.textContent = text(event.venue, "Lugar por confirmar");
        const ticket = document.createElement("div");
        ticket.className = "ticket-box";
        if (event.statusLabel === "Final") {
          const finalStatus = document.createElement("strong");
          finalStatus.textContent = "Partido disputado";
          ticket.appendChild(finalStatus);
        } else if (event.statusLabel === "Aplazado") {
          const postponedStatus = document.createElement("strong");
          postponedStatus.textContent = "Pendiente de reprogramación";
          ticket.appendChild(postponedStatus);
        } else {
          const price = document.createElement("strong");
          price.textContent = text(event.ticketPrice, "0 €");
          const button = document.createElement(event.ticketEnabled && event.ticketUrl ? "a" : "span");
          button.className = "ticket-action";
          if (event.ticketEnabled && event.ticketUrl) {
            button.href = text(event.ticketUrl);
            button.textContent = "Obtener entrada";
          } else {
            button.textContent = calendar.demoMode ? "Entrada demo" : "Próximamente";
            button.setAttribute("aria-disabled", "true");
          }
          ticket.append(price, button);
        }
        footer.append(venue, ticket);

        if (event.report && event.reportAnchor) {
          const reportLink = document.createElement("a");
          reportLink.className = "match-report-link";
          reportLink.href = text(event.reportAnchor);
          reportLink.textContent = "Leer la crónica de este partido →";
          card.appendChild(reportLink);
        }

        if (calendar.demoMode) {
          const demo = document.createElement("span");
          demo.className = "demo-label";
          demo.textContent = "Demostración · no genera reserva";
          card.appendChild(demo);
        }
        card.append(meta, match, footer);
        if (event.statusNote) {
          const note = document.createElement("p");
          note.className = "match-note";
          note.textContent = text(event.statusNote);
          card.appendChild(note);
        }
        calendarGrid.appendChild(card);
      });
    }
  }

  const productGrid = $("#product-grid");
  if (productGrid) {
    const products = Array.isArray(config.products) ? config.products.filter((product) => product.published === true) : [];
    if (!products.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "El catálogo se publicará cuando estén confirmados los productos, precios y condiciones.";
      productGrid.appendChild(empty);
    } else {
      products.forEach((product) => {
        const article = document.createElement("article");
        article.className = "product-card";

        let media;
        if (text(product.image)) {
          media = document.createElement("img");
          media.className = "product-image";
          media.src = text(product.image);
          media.alt = text(product.name, "Producto del Malibú FC");
          media.loading = "lazy";
          media.width = 900;
          media.height = 1200;
        } else {
          media = document.createElement("div");
          media.className = "product-placeholder";
          media.setAttribute("role", "img");
          media.setAttribute("aria-label", "Imagen pendiente de " + text(product.name, "producto"));
          const category = document.createElement("span");
          category.textContent = text(product.category, "Malibú FC");
          const visual = document.createElement("strong");
          visual.textContent = text(product.visualLabel, "MFC");
          const pending = document.createElement("small");
          pending.textContent = "Imagen pendiente";
          media.append(category, visual, pending);
        }

        const content = document.createElement("div");
        content.className = "product-content";
        const meta = document.createElement("div");
        meta.className = "product-meta";
        const heading = document.createElement("h3");
        heading.textContent = text(product.name, "Producto");
        const price = document.createElement("span");
        price.className = "product-price";
        price.textContent = text(product.price, "Precio pendiente");
        meta.append(heading, price);

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = text(product.description);
        const details = document.createElement("p");
        details.className = "product-detail";
        details.textContent = text(product.details);

        const order = document.createElement("a");
        order.className = "button button-primary product-order";
        const message = `Hola, quiero información para pedir: ${text(product.name, "producto del Malibú FC")}.`;
        if (hasWhatsApp && product.orderEnabled === true) {
          order.href = buildWhatsAppUrl(message);
          order.target = "_blank";
          order.rel = "noopener";
          order.textContent = "Pedir por WhatsApp";
        } else {
          setDisabledLink(order, "Pedidos pendientes");
        }

        if (text(product.statusLabel)) {
          const status = document.createElement("span");
          status.className = "product-status";
          status.textContent = text(product.statusLabel);
          content.appendChild(status);
        }
        content.append(meta, description, details, order);
        article.append(media, content);
        productGrid.appendChild(article);
      });
    }
  }

  const renderPartnerGrid = (selector, items, emptyText) => {
    const grid = $(selector);
    if (!grid) return;

    const activeItems = Array.isArray(items) ? items.filter((item) => item.active === true) : [];
    if (!activeItems.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = emptyText;
      grid.appendChild(empty);
      return;
    }

    activeItems.forEach((item) => {
      const element = item.url ? document.createElement("a") : document.createElement("div");
      element.className = "partner-card";

      if (item.logo) {
        const logo = document.createElement("img");
        logo.className = "partner-logo";
        logo.src = text(item.logo);
        logo.alt = `Logotipo de ${text(item.name)}`;
        logo.loading = "lazy";
        element.appendChild(logo);
      }

      const info = document.createElement("div");
      info.className = "partner-info";
      const name = document.createElement("span");
      name.className = "partner-name";
      name.textContent = text(item.name);
      info.appendChild(name);

      if (item.url) {
        const action = document.createElement("span");
        action.className = "partner-action";
        action.textContent = "Visitar enlace ↗";
        info.appendChild(action);
        element.href = text(item.url);
        element.target = "_blank";
        element.rel = "noopener noreferrer";
      }

      element.appendChild(info);

      grid.appendChild(element);
    });
  };

  renderPartnerGrid("#sponsor-grid", config.sponsors, "Los patrocinadores se incorporarán cuando estén confirmados y autorizados.");
  renderPartnerGrid("#second-kit-sponsor-grid", config.secondKitSponsors, "Los patrocinadores de la segunda equipación se incorporarán cuando estén confirmados y autorizados.");
  renderPartnerGrid("#collaborator-grid", config.collaborators, "Los colaboradores se incorporarán cuando estén confirmados y autorizados.");

  const competitionLinks = $("#competition-links");
  const competitionTitle = $("#competition-title");
  if (competitionTitle && config.competition?.name) {
    competitionTitle.textContent = `Jugamos en la ${text(config.competition.name)}`;
  }
  if (competitionLinks && config.competition) {
    const competitionItems = [
      { name: "Web oficial", url: config.competition.websiteUrl },
      { name: "Instagram", url: config.competition.instagramUrl },
      { name: "Facebook", url: config.competition.facebookUrl }
    ];

    competitionItems.filter((item) => item.url).forEach((item) => {
      const link = document.createElement("a");
      link.className = "competition-link";
      link.href = text(item.url);
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const label = document.createElement("span");
      label.textContent = item.name;
      const action = document.createElement("strong");
      action.textContent = "Abrir ↗";
      link.append(label, action);
      competitionLinks.appendChild(link);
    });
  }

  const socialGrid = $("#social-grid");
  if (socialGrid) {
    const socialItems = [
      { name: "Instagram", detail: "@malibufc__", url: config.instagramUrl },
      { name: "YouTube", detail: config.youtubeUrl ? "Canal oficial" : (config.youtubeLabel || "Canal pendiente de crear"), url: config.youtubeUrl },
      { name: "Veo", detail: config.veoUrl ? (config.veoLabel || "Archivo de partidos") : "Grabaciones pendientes", url: config.veoUrl }
    ];

    socialItems.forEach((item) => {
      const element = item.url ? document.createElement("a") : document.createElement("div");
      element.className = "social-card";
      if (item.url) {
        element.href = text(item.url);
        element.target = "_blank";
        element.rel = "noopener noreferrer";
      } else {
        element.classList.add("social-card-disabled");
        element.setAttribute("aria-disabled", "true");
      }

      const name = document.createElement("strong");
      name.textContent = item.name;
      const detail = document.createElement("span");
      detail.textContent = item.detail;
      element.append(name, detail);
      socialGrid.appendChild(element);
    });
  }

  $$(".whatsapp-general").forEach((link) => {
    if (!hasWhatsApp) {
      setDisabledLink(link, "WhatsApp pendiente");
      return;
    }
    link.href = buildWhatsAppUrl(config.whatsappGeneralMessage || "Hola, contacto desde la web del Malibú FC.");
    link.target = "_blank";
    link.rel = "noopener";
  });

  $$(".instagram-link").forEach((link) => {
    if (!config.instagramUrl) {
      setDisabledLink(link, "Instagram pendiente");
      return;
    }
    link.href = text(config.instagramUrl);
    link.target = "_blank";
    link.rel = "noopener";
  });

  $$(".email-link").forEach((link) => {
    if (!config.email) {
      setDisabledLink(link, "Correo pendiente");
      return;
    }
    link.href = `mailto:${text(config.email)}`;
  });

  const contactForm = $("#contact-form");
  if (contactForm && config.email) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const sender = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "Contacto desde malibufc.es").trim();
      const message = String(formData.get("message") || "").trim();
      const body = `Nombre: ${name}\nCorreo: ${sender}\n\n${message}`;
      window.location.href = `mailto:${text(config.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  const matchdays = Array.isArray(config.calendar?.events) ? config.calendar.events : [];
  const matchday = matchdays[0];
  const matchdayFixtures = $("#matchday-fixtures");
  if (matchdayFixtures && matchdays.length) {
    const clubTeams = ["Malibú Hacendado", "Malibú FC"];
    const eventBelongsTo = (event, team) => [event.home, event.away]
      .some((value) => text(value).trim().toLowerCase() === team.toLowerCase());
    const latestByTeam = clubTeams
      .map((team) => matchdays
        .filter((event) => event.statusLabel === "Final" && eventBelongsTo(event, team))
        .sort((a, b) => new Date(b.dateISO || 0) - new Date(a.dateISO || 0))[0])
      .filter(Boolean);
    const nextByTeam = clubTeams
      .map((team) => matchdays
        .filter((event) => event.statusLabel === "Próximo" && event.dateISO && eventBelongsTo(event, team))
        .sort((a, b) => new Date(a.dateISO || 0) - new Date(b.dateISO || 0))[0])
      .filter(Boolean);
    const homepageMatchdays = [...latestByTeam, ...nextByTeam];
    const fixtureCopy = (event) => event.resultLabel
      ? `${text(event.home, "Malibú FC")} ${text(event.resultLabel)} ${text(event.away, "Rival por confirmar")}`
      : `${text(event.home, "Malibú FC")} vs ${text(event.away, "Rival por confirmar")}`;
    matchdayFixtures.replaceChildren();
    homepageMatchdays.forEach((event) => {
      const card = document.createElement("article");
      card.className = "matchday-fixture";
      card.dataset.status = event.statusLabel === "Final" ? "final" : "next";
      const team = document.createElement("strong");
      team.textContent = text(event.home, "Malibú FC");
      const opponent = document.createElement("span");
      opponent.textContent = `vs ${text(event.away, "Rival por confirmar")}`;
      const tag = document.createElement("small");
      tag.className = "matchday-fixture-tag";
      tag.textContent = event.statusLabel === "Final" ? "Último partido" : "Próximo partido";
      card.appendChild(tag);
      if (event.resultLabel) {
        const score = document.createElement("span");
        score.className = "matchday-score";
        score.textContent = text(event.resultLabel);
        card.appendChild(score);
      }
      const details = document.createElement("small");
      details.textContent = `${text(event.dateLabel, "Fecha por confirmar")} · ${text(event.venue, "Campo por confirmar")}`;
      card.prepend(team, opponent);
      card.appendChild(details);
      if (event.report && event.reportAnchor) {
        const reportLink = document.createElement("a");
        reportLink.className = "matchday-report-link";
        reportLink.href = text(event.reportAnchor);
        reportLink.textContent = "Ver crónica →";
        card.appendChild(reportLink);
      }
      matchdayFixtures.appendChild(card);
    });
    const fanMatchCopy = $("#fan-match-copy");
    if (fanMatchCopy) fanMatchCopy.textContent = homepageMatchdays.map(fixtureCopy).join(" | ");
  }

  const clubNews = (Array.isArray(config.news) ? config.news : [])
    .filter((item) => item.published === true)
    .sort((a, b) => text(b.dateISO).localeCompare(text(a.dateISO)));
  const clubNewsList = $("#club-news-list");
  if (clubNewsList) {
    clubNews.forEach((item) => {
      const card = document.createElement("article");
      card.className = "latest-news-card club-news-feature";
      const imageLink = document.createElement("a");
      imageLink.href = item.url;
      imageLink.setAttribute("aria-label", item.title);
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.imageAlt;
      image.width = 1092;
      image.height = 1441;
      image.loading = "lazy";
      imageLink.append(image);
      const body = document.createElement("div");
      const date = document.createElement("p");
      date.className = "eyebrow";
      date.textContent = `${item.dateLabel} · ${item.category}`;
      const title = document.createElement("h3");
      title.textContent = item.title;
      const summary = document.createElement("p");
      summary.textContent = item.summary;
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = item.url;
      link.textContent = "Leer la noticia →";
      body.append(date, title, summary, link);
      card.append(imageLink, body);
      clubNewsList.append(card);
    });
  }
  const newsArticle = $("[data-news-id]");
  if (newsArticle) {
    const item = clubNews.find((entry) => entry.id === newsArticle.dataset.newsId);
    if (item) {
      $("#news-title", newsArticle).textContent = item.title;
      $("#news-date", newsArticle).textContent = item.dateLabel;
      $("#news-date", newsArticle).dateTime = item.dateISO;
      $("#news-summary", newsArticle).textContent = item.summary;
      const poster = $("#news-poster", newsArticle);
      poster.src = item.image;
      poster.alt = item.imageAlt;
      $("#news-caption", newsArticle).textContent = item.imageCaption;
      item.paragraphs.forEach((copy) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = copy;
        $("#news-copy", newsArticle).append(paragraph);
      });
      item.players.forEach((player) => {
        const entry = document.createElement("li");
        const title = document.createElement("h3");
        title.textContent = player.name;
        const position = document.createElement("p");
        position.className = "eyebrow";
        position.textContent = player.position;
        const description = document.createElement("p");
        description.textContent = player.description;
        entry.append(position, title, description);
        $("#news-players", newsArticle).append(entry);
      });
      $("#news-closing", newsArticle).textContent = item.closing;
      $("#news-source", newsArticle).href = item.sourceUrl;
    }
  }

  const matchReports = (Array.isArray(config.calendar?.events) ? config.calendar.events : [])
    .filter((event) => event.report && event.reportId && event.reportAnchor)
    .sort((a, b) => new Date(b.dateISO || 0) - new Date(a.dateISO || 0));
  const matchReportList = $("#match-report-list");
  const latestMatchNews = $("#latest-match-news");
  if (matchReports.length && matchReportList) {
    matchReports.forEach((event, index) => {
      const report = event.report;
      const article = document.createElement("article");
      article.className = "report-card";
      article.id = text(event.reportId);
      article.dataset.score = text(event.resultLabel, "MFC");

      const heading = document.createElement("div");
      heading.className = "report-heading";
      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = `${text(event.competition)} · ${text(event.dateLabel)}`;
      const title = document.createElement("h2");
      title.textContent = text(report.title, `${text(event.home)} ${text(event.resultLabel)} ${text(event.away)}`);
      heading.append(eyebrow, title);

      const lead = document.createElement("p");
      lead.className = "report-lead";
      lead.textContent = text(report.text);

      const awards = document.createElement("div");
      awards.className = "report-awards";
      awards.setAttribute("aria-label", "Protagonistas de la jornada");
      (Array.isArray(report.awards) ? report.awards : []).forEach((award) => {
        const item = document.createElement("div");
        const label = document.createElement("span");
        label.textContent = text(award.label);
        const player = document.createElement("strong");
        player.textContent = text(award.player);
        item.append(label, player);
        if (award.detail) {
          const detail = document.createElement("small");
          detail.textContent = text(award.detail);
          item.appendChild(detail);
        }
        awards.appendChild(item);
      });

      article.append(heading, lead, awards);
      matchReportList.appendChild(article);

      if (latestMatchNews) {
        const card = document.createElement("article");
        card.className = `latest-news-card${index === 0 ? " latest-news-feature" : ""}`;
        const newsEyebrow = document.createElement("p");
        newsEyebrow.className = "eyebrow";
        newsEyebrow.textContent = `${text(event.dateLabel)} · Resultado final`;
        const newsTitle = document.createElement("h3");
        newsTitle.textContent = `${text(event.home)} ${text(event.resultLabel)} ${text(event.away)}`;
        const summary = document.createElement("p");
        summary.textContent = text(report.text);
        const link = document.createElement("a");
        link.className = "text-link";
        link.href = text(event.reportAnchor);
        link.textContent = "Leer la crónica →";
        card.append(newsEyebrow, newsTitle, summary, link);
        latestMatchNews.appendChild(card);
      }
    });
  }

  const statsRoot = $("#season-stats");
  if (statsRoot) {
    const seasons = Array.isArray(config.statistics?.seasons) ? config.statistics.seasons : [];
    if (!seasons.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "El histórico se publicará cuando existan actas de temporada validadas.";
      statsRoot.appendChild(empty);
    } else {
      seasons.forEach((season) => {
        const article = document.createElement("article");
        article.className = "season-stat-card";
        const heading = document.createElement("div");
        heading.className = "season-stat-heading";
        const title = document.createElement("h2");
        title.textContent = `Temporada ${text(season.label)}`;
        const status = document.createElement("span");
        status.className = "status-pill";
        status.textContent = text(season.status, "Estado pendiente");
        heading.append(title, status);
        const meta = document.createElement("p");
        meta.className = "season-stat-meta";
        meta.textContent = `${text(season.team, "Malibú FC")} · ${text(season.division, "Categoría pendiente")} · ${text(season.competition, "Competición pendiente")}`;
        const sourceLink = document.createElement("a");
        sourceLink.className = "season-stat-source";
        sourceLink.href = text(season.sourceUrl, "#");
        sourceLink.textContent = text(season.sourceLabel, "Fuente oficial");
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        const sourceLinks = document.createElement("div");
        sourceLinks.className = "season-stat-sources";
        sourceLinks.appendChild(sourceLink);
        if (season.teamUrl) {
          const teamLink = document.createElement("a");
          teamLink.className = "season-stat-source season-stat-team-link";
          teamLink.href = text(season.teamUrl);
          teamLink.textContent = text(season.teamLabel, "Ver ficha del equipo");
          teamLink.target = "_blank";
          teamLink.rel = "noopener noreferrer";
          sourceLinks.appendChild(teamLink);
        }
        const metrics = document.createElement("div");
        metrics.className = "season-stat-metrics";
        [["Partidos", season.matches], ["Victorias", season.wins], ["Empates", season.draws], ["Derrotas", season.losses], ["Goles a favor", season.goalsFor], ["Goles en contra", season.goalsAgainst]].forEach(([label, value]) => {
          const metric = document.createElement("div");
          const valueEl = document.createElement("strong");
          valueEl.textContent = text(value, "—");
          const labelEl = document.createElement("span");
          labelEl.textContent = label;
          metric.append(valueEl, labelEl);
          metrics.appendChild(metric);
        });
        const leaders = document.createElement("div");
        leaders.className = "season-stat-leaders";
        const leadersTitle = document.createElement("h3");
        leadersTitle.textContent = "Producción ofensiva confirmada · datos parciales";
        leaders.appendChild(leadersTitle);
        (Array.isArray(season.playerLeaders) ? season.playerLeaders : []).forEach((leader) => {
          const row = document.createElement("div");
          row.className = "leader-row";
          const name = document.createElement("strong");
          name.textContent = text(leader.name, "Jugador");
          const numbers = document.createElement("span");
          const goalCount = Number(leader.goals) || 0;
          const goalLabel = goalCount === 1 ? "gol" : "goles";
          const assists = leader.assists == null ? "asistencias sin dato" : `${text(leader.assists, 0)} ${Number(leader.assists) === 1 ? "asistencia" : "asistencias"}`;
          numbers.textContent = `${goalCount} ${goalLabel} · ${assists}`;
          row.append(name, numbers);
          leaders.appendChild(row);
        });
        const note = document.createElement("p");
        note.className = "season-stat-note";
        note.textContent = text(season.note);
        article.append(heading, meta, sourceLinks, metrics, leaders, note);
        statsRoot.appendChild(article);
      });
    }
  }
  const matchdayCountdown = $("#matchday-countdown");
  const matchDate = matchday?.dateISO || matchday?.date;
  if (matchdayCountdown) {
    if (!matchDate) {
      matchdayCountdown.textContent = "Jornada por confirmar";
    } else {
      const targetDate = new Date(matchDate);
      const updateCountdown = () => {
        const remaining = targetDate.getTime() - Date.now();
        if (Number.isNaN(targetDate.getTime()) || remaining <= 0) {
          matchdayCountdown.textContent = remaining <= 0 ? "Jornada en curso" : "Jornada por confirmar";
          return;
        }
        const days = Math.ceil(remaining / 86400000);
        matchdayCountdown.textContent = `${days} ${days === 1 ? "día" : "días"}`;
      };
      updateCountdown();
      window.setInterval(updateCountdown, 3600000);
    }
  }
  const revealItems = $$(".section, .matchday-strip, .portal-card, .gallery-card, .partner-card, .social-card");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
    revealItems.forEach((item) => {
      item.classList.add("reveal-item");
      revealObserver.observe(item);
    });
  }
  const fanTabs = $$(".fan-tab");
  const fanPanels = $$(".fan-panel");
  fanTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      fanTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      fanPanels.forEach((panel) => {
        const visible = panel.id === tab.getAttribute("aria-controls");
        panel.classList.toggle("is-visible", visible);
        panel.hidden = !visible;
      });
    });
  });
})();
