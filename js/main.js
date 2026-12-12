/**
 * Main interactive logic — Amadou Touré Portfolio
 * Theme persistence, project filtering, accessible case-study modal,
 * clipboard copy, and static mailto composer.
 */
(function () {
  "use strict";

  var THEME_KEY = "at-portfolio-theme";

  var PROJECTS = {
    koima: {
      title: "Köma",
      kicker: "Réalisation majeure · Solution multi-composants réalisée en autonomie",
      badges: [
        { label: "En production", cls: "status-prod" },
        { label: "Projet personnel · Bout en bout", cls: "context-badge" }
      ],
      image: "assets/images/projects/koima.svg",
      imageAlt: "Architecture à 4 composants de la plateforme Köma",
      description:
        "Solution logicielle personnelle conçue et développée individuellement de bout en bout, structurée en quatre dépôts complémentaires (mobile, API backend, back-office d'administration et site vitrine). Le site vitrine public présente Köma comme une plateforme B2B2C d'avantages employés au Mali.",
      problem:
        "Permettre à des entreprises de distribuer et gérer des avantages pour leurs employés auprès de commerçants partenaires, en coordonnant trois profils distincts (entreprises, bénéficiaires et commerçants). [Problématique métier détaillée à compléter / valider selon le périmètre interne exact.]",
      solution:
        "Une architecture modulaire séparant l'application mobile (koma_mobile), les services API (koma_api), l'interface d'administration (koma_admin) et le site vitrine public (koma_vitrine) déployé sur GitHub Pages.",
      features: [
        "Espace Entreprise (tableau de bord, bénéficiaires, recharges — visible sur koma_vitrine)",
        "Espace Employé / Bénéficiaire (solde, historique, partenaires — visible sur koma_vitrine)",
        "Espace Commerçant / Vendeur (acceptation de paiements et suivi — visible sur koma_vitrine)",
        "Authentification par code PIN et notifications (mentionnées sur koma_vitrine)",
        "[À compléter après validation : règles métier internes de koma_api et koma_admin]"
      ],
      architecture:
        "Architecture découplée en quatre briques : client mobile multiplateforme (Flutter), API REST centrale (Java), interface d'administration web (TypeScript) et site vitrine statique (HTML/CSS/JS).",
      role:
        "Conception, développement et mise en production en autonomie complète sur l'ensemble des composants du projet.",
      tech: ["Flutter", "Java", "TypeScript", "HTML5", "CSS3", "JavaScript"],
      repos: [
        { name: "koma_mobile", url: null },
        { name: "koma_api", url: null },
        { name: "koma_admin", url: null },
        { name: "koma_vitrine", url: "https://github.com/amadoutoure14/koma_vitrine" }
      ],
      links: [
        { label: "Visiter le site vitrine", url: "https://amadoutoure14.github.io/koma_vitrine/", primary: true },
        { label: "Dépôt koma_vitrine", url: "https://github.com/amadoutoure14/koma_vitrine", primary: false }
      ],
      note:
        "Conformément au souci d'exactitude, seules les informations confirmées et les éléments publics de koma_vitrine sont affichés. Les détails internes des dépôts privés restent à compléter après validation."
    },

    coutura: {
      title: "Coutura",
      kicker: "Solution métier multiplateforme · Phase de test engagée",
      badges: [
        { label: "Projet réalisé", cls: "status-done" }
      ],
      image: "assets/images/projects/coutura.svg",
      imageAlt: "Présentation multiplateforme de la solution Coutura : mobile, web et API",
      description:
        "Application de gestion complète pensée pour les ateliers de couture, réunissant le pilotage quotidien de l'activité, le suivi financier, la coordination d'équipe et la communication interne sur mobile et navigateur.",
      problem:
        "De nombreux ateliers de couture gèrent encore manuellement leurs commandes, modèles, affectations de tâches et encaissements, ce qui rend le suivi d'activité et la coordination d'équipe difficiles au quotidien.",
      solution:
        "Une solution métier multiplateforme connectée à une base centralisée permettant aux équipes de suivre chaque aspect de l'atelier depuis une application mobile Flutter ou une interface web Angular.",
      features: [
        "Gestion d'atelier et suivi global des activités",
        "Gestion du catalogue de modèles",
        "Gestion financière de l'atelier",
        "Création, attribution et suivi des tâches",
        "Gestion d'équipe et collaboration",
        "Alertes, notifications et messagerie instantanée"
      ],
      architecture:
        "Backend REST développé en Java avec Spring Boot relié à une base de données relationnelle MySQL, consommé par une application mobile Flutter (coutura_mobile) et un frontend web Angular (coutura-web).",
      role:
        "Conception et réalisation de la solution multiplateforme (architecture API, base de données, client mobile et interface web) — projet abouti avec phase de test engagée.",
      tech: ["Flutter", "Java", "Spring Boot", "Angular", "MySQL"],
      repos: [
        { name: "coutura_mobile", url: null },
        { name: "coutura_api", url: null },
        { name: "coutura-web", url: null }
      ],
      links: [],
      note:
        "Projet abouti avec phase de test engagée. Les dépôts associés sont privés."
    },

    parc: {
      title: "Parc",
      kicker: "Contexte professionnel Telecel Mali · Réalisation en équipe",
      badges: [
        { label: "Projet réalisé", cls: "status-done" },
        { label: "Réalisation en équipe", cls: "status-team" }
      ],
      image: "assets/images/projects/parc.svg",
      imageAlt: "Architecture du projet collaboratif Parc : Angular, Java et Docker",
      description:
        "Solution logicielle de gestion du parc automobile développée collectivement dans le contexte professionnel de Telecel Mali, structurée en trois dépôts (frontend web, API backend et configuration Docker).",
      problem:
        "Structurer et centraliser le suivi opérationnel du parc automobile dans une interface web fiable et maintenable en environnement d'équipe.",
      solution:
        "Une application web Angular connectée à une API backend Java, accompagnée d'une configuration conteneurisée sous Docker pour homogénéiser l'exécution et le travail collaboratif.",
      features: [
        "Interface web Angular dédiée au suivi du parc automobile",
        "Services API Java assurant les traitements applicatifs",
        "Conteneurisation Docker des composants pour un déploiement reproductible"
      ],
      architecture:
        "Séparation claire entre l'application cliente Angular (parc), l'API serveur Java (parc_api) et l'infrastructure conteneurisée (parc_docker).",
      role:
        "Participation collaborative au développement en équipe (sans m'attribuer la totalité du projet), notamment sur l'interface utilisateur Angular et son intégration.",
      tech: ["Angular", "TypeScript", "Java", "Docker"],
      repos: [
        { name: "parc", url: "https://github.com/amadoutoure14/parc" },
        { name: "parc_api", url: null },
        { name: "parc_docker", url: null }
      ],
      links: [
        { label: "Voir le dépôt frontend (parc)", url: "https://github.com/amadoutoure14/parc", primary: false }
      ],
      note:
        "Confidentialité Telecel Mali respectée : aucune donnée interne, capture opérationnelle ou architecture propriétaire sensible n'est exposée."
    },

    mytelecel: {
      title: "MyTelecel",
      kicker: "Application mobile · Écosystème Telecel",
      badges: [
        { label: "Livré", cls: "status-delivered" }
      ],
      image: "assets/images/projects/mytelecel-app.png",
      imageAlt: "Écran d'accueil de l'application mobile MyTelecel",
      description:
        "Application mobile développée avec Flutter offrant aux utilisateurs un accès mobile simplifié à leur compte, aux offres, aux services et aux informations SMS.",
      problem:
        "Faciliter la consultation et l'accès aux services et offres télécoms depuis une interface mobile unique et accessible.",
      solution:
        "Une application Flutter regroupant les rubriques clés visibles sur l'interface (Mon compte, Mes services, Offres, SMS Infos, À propos).",
      features: [
        "Navigation vers Mon compte et Mes services",
        "Consultation des offres disponibles",
        "Rubrique SMS Infos et section À propos"
      ],
      architecture:
        "Application mobile développée avec le framework Flutter / Dart.",
      role:
        "Contribution au projet mobile MyTelecel. [Le détail précis des modules ou écrans pris en charge n'est pas inventé et peut être précisé ultérieurement.]",
      tech: ["Flutter", "Dart"],
      repos: [
        { name: "MyTelecel", url: null }
      ],
      links: [
        { label: "Voir la vitrine de téléchargement", url: "https://amadoutoure14.github.io/MyTelecelVitrine/", primary: false }
      ],
      note: null
    },

    "mytelecel-vitrine": {
      title: "MyTelecel Vitrine",
      kicker: "Plateforme web statique · Distribution applicative",
      badges: [
        { label: "Disponible", cls: "status-available" }
      ],
      image: "assets/images/projects/mytelecel-vitrine.svg",
      imageAlt: "Page web de présentation et téléchargement MyTelecel Vitrine",
      description:
        "Plateforme web statique conçue pour présenter l'application MyTelecel et permettre aux utilisateurs de la télécharger directement en un clic.",
      problem:
        "Disposer d'un point d'accès web simple, léger et universel permettant de présenter l'application MyTelecel et de distribuer le fichier d'installation APK.",
      solution:
        "Une page vitrine rapide en HTML5 et CSS3 pur, sans dépendance lourde, hébergée publiquement sur GitHub Pages.",
      features: [
        "Présentation visuelle de l'application mobile MyTelecel",
        "Lien de téléchargement direct de l'application",
        "Page statique légère et immédiatement accessible sur navigateur"
      ],
      architecture:
        "Architecture web statique HTML5 / CSS3 servie via GitHub Pages.",
      role:
        "Réalisation de la plateforme web vitrine de téléchargement.",
      tech: ["HTML5", "CSS3", "GitHub Pages"],
      repos: [
        { name: "MyTelecelVitrine", url: "https://github.com/amadoutoure14/MyTelecelVitrine" }
      ],
      links: [
        { label: "Ouvrir la plateforme en ligne", url: "https://amadoutoure14.github.io/MyTelecelVitrine/", primary: true },
        { label: "Code source GitHub", url: "https://github.com/amadoutoure14/MyTelecelVitrine", primary: false }
      ],
      note: null
    },

    dtfc: {
      title: "DFC / DTFC",
      kicker: "Création web · CMS WordPress",
      badges: [
        { label: "Projet réalisé", cls: "status-done" }
      ],
      image: "assets/images/projects/dtfc.svg",
      imageAlt: "Présentation du projet web DFC / DTFC réalisé sous WordPress",
      description:
        "Projet de création de site web développé à l'aide du système de gestion de contenu WordPress.",
      problem:
        "Mettre en place une présence web structurée reposant sur un CMS facilitant la gestion éditoriale.",
      solution:
        "Conception et réalisation du site web sous WordPress (dépôt dt-fc).",
      features: [
        "Site web structuré sous WordPress",
        "[Fonctionnalités ou rubriques spécifiques à compléter si nécessaire sans extrapolation]"
      ],
      architecture:
        "Site web basé sur le CMS WordPress.",
      role:
        "Réalisation du projet web sous WordPress.",
      tech: ["WordPress"],
      repos: [
        { name: "dt-fc", url: null }
      ],
      links: [],
      note:
        "Aucune fonctionnalité supplémentaire non documentée n'a été ajoutée à cette fiche."
    },

    wassa: {
      title: "Wassa / E-Poissonnerie",
      kicker: "Mise en relation · Filière poissonnerie en ligne",
      badges: [
        { label: "Statut à confirmer", cls: "status-pending" }
      ],
      image: "assets/images/projects/wassa.svg",
      imageAlt: "Architecture envisagée pour Wassa et api-epoissonnerie",
      description:
        "Solution destinée à mettre en relation les acteurs du domaine de la poissonnerie en ligne, articulée autour d'une application mobile (Wassa) et d'un backend Java (api-epoissonnerie).",
      problem:
        "Faciliter la mise en relation numérique entre les acteurs du secteur de la poissonnerie.",
      solution:
        "Couple applicatif associant une application mobile Flutter et une API backend Java. [Détails fonctionnels à compléter après analyse des dépôts privés.]",
      features: [
        "Application mobile dédiée (dépôt Wassa — Flutter)",
        "API backend dédiée (dépôt api-epoissonnerie — Java)",
        "[Liste détaillée des fonctionnalités à confirmer après inspection du code source]"
      ],
      architecture:
        "Frontend mobile Flutter (Wassa) communiquant avec une API REST Java (api-epoissonnerie).",
      role:
        "Conception et développement sur l'application mobile et l'API. [Périmètre exact et statut d'avancement à confirmer après analyse.]",
      tech: ["Flutter", "Java"],
      repos: [
        { name: "Wassa", url: null },
        { name: "api-epoissonnerie", url: null }
      ],
      links: [],
      note:
        "Les dépôts Wassa et api-epoissonnerie n'étant pas publics, aucun statut de livraison ou fonctionnalité non vérifiée n'est attribué arbitrairement."
    }
  };

  var PROJECT_ORDER = ["koima", "coutura", "parc", "mytelecel", "mytelecel-vitrine", "dtfc", "wassa"];

  /* ---------------- Theme Toggle ---------------- */
  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function applyTheme(theme, persist) {
      document.documentElement.setAttribute("data-theme", theme);
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"
      );
      if (persist) {
        try {
          localStorage.setItem(THEME_KEY, theme);
        } catch (e) {
          // Storage disabled; ignore cleanly
        }
      }
    }

    var current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current, false);

    btn.addEventListener("click", function () {
      var now = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(now, true);
    });
  }

  /* ---------------- Project Filters ---------------- */
  function initFilters() {
    var buttons = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll(".project-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");

        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-categories") || "").split(/\s+/);
          var match = filter === "all" || cats.indexOf(filter) !== -1;

          card.classList.remove("is-filtering-in");
          if (match) {
            card.hidden = false;
            card.classList.add("is-visible");
            // Force reflow to replay subtle entrance cleanly
            void card.offsetWidth;
            card.classList.add("is-filtering-in");
          } else {
            card.hidden = true;
          }
        });
      });
    });
  }

  /* ---------------- Case-Study Modal ---------------- */
  function initModal() {
    var modal = document.getElementById("project-modal");
    if (!modal) return;

    var panel = modal.querySelector(".modal-panel");
    var closeBtn = document.getElementById("modal-close");
    var prevBtn = document.getElementById("modal-prev");
    var nextBtn = document.getElementById("modal-next");
    var openTriggers = document.querySelectorAll(".js-open-project");
    var lastTrigger = null;
    var activeProjectId = null;

    var elKicker = document.getElementById("modal-kicker");
    var elBadges = document.getElementById("modal-badges");
    var elTitle = document.getElementById("modal-title");
    var elDesc = document.getElementById("modal-description");
    var elImg = document.getElementById("modal-image");
    var elFigure = document.getElementById("modal-figure");
    var elProblem = document.getElementById("modal-problem");
    var elSolution = document.getElementById("modal-solution");
    var elFeatures = document.getElementById("modal-features");
    var elArch = document.getElementById("modal-architecture");
    var elRole = document.getElementById("modal-role");
    var elTech = document.getElementById("modal-tech");
    var elRepos = document.getElementById("modal-repos");
    var elNote = document.getElementById("modal-note");
    var elActions = document.getElementById("modal-actions");

    function clearNode(node) {
      while (node.firstChild) {
        node.removeChild(node.firstChild);
      }
    }

    function renderProject(projectId) {
      var p = PROJECTS[projectId];
      if (!p) return;
      activeProjectId = projectId;

      elKicker.textContent = p.kicker;
      elTitle.textContent = p.title;
      elDesc.textContent = p.description;
      if (p.image) {
        elImg.src = p.image;
        elImg.alt = p.imageAlt || "";
        if (elFigure) elFigure.hidden = false;
      } else {
        elImg.removeAttribute("src");
        elImg.alt = "";
        if (elFigure) elFigure.hidden = true;
      }
      elProblem.textContent = p.problem;
      elSolution.textContent = p.solution;
      elArch.textContent = p.architecture;
      elRole.textContent = p.role;

      clearNode(elBadges);
      p.badges.forEach(function (b) {
        var span = document.createElement("span");
        span.className = "status-badge " + b.cls;
        span.textContent = b.label;
        elBadges.appendChild(span);
      });

      clearNode(elFeatures);
      p.features.forEach(function (f) {
        var li = document.createElement("li");
        li.textContent = f;
        elFeatures.appendChild(li);
      });

      clearNode(elTech);
      p.tech.forEach(function (t) {
        var span = document.createElement("span");
        span.className = "tech-chip";
        span.textContent = t;
        elTech.appendChild(span);
      });

      clearNode(elRepos);
      p.repos.forEach(function (r) {
        if (r.url) {
          var a = document.createElement("a");
          a.className = "repo-tag";
          a.href = r.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = r.name + " ↗";
          elRepos.appendChild(a);
        } else {
          var span = document.createElement("span");
          span.className = "repo-tag";
          span.textContent = r.name;
          elRepos.appendChild(span);
        }
      });

      if (p.note) {
        elNote.textContent = p.note;
        elNote.hidden = false;
      } else {
        elNote.textContent = "";
        elNote.hidden = true;
      }

      clearNode(elActions);
      p.links.forEach(function (lnk) {
        var a = document.createElement("a");
        a.className = lnk.primary ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline";
        a.href = lnk.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = lnk.label + " ↗";
        elActions.appendChild(a);
      });

      var scrollBox = document.getElementById("modal-content");
      if (scrollBox) scrollBox.scrollTop = 0;
    }

    function openModal(projectId, trigger) {
      if (!PROJECTS[projectId]) return;
      lastTrigger = trigger || document.activeElement;
      renderProject(projectId);
      modal.hidden = false;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (panel) panel.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.hidden = true;
      document.body.style.overflow = "";
      elImg.removeAttribute("src");
      if (elFigure) elFigure.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function stepProject(delta) {
      var idx = PROJECT_ORDER.indexOf(activeProjectId);
      if (idx === -1) return;
      var nextIdx = (idx + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length;
      renderProject(PROJECT_ORDER[nextIdx]);
    }

    openTriggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.getAttribute("data-project"), btn);
      });
    });

    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepProject(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepProject(1); });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        var focusable = modal.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------------- Clipboard Copy ---------------- */
  function initCopyEmail() {
    var btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-copy");
      if (!val) return;

      function showDone() {
        var original = "Copier";
        btn.textContent = "Copié";
        setTimeout(function () {
          btn.textContent = original;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(showDone).catch(function () {
          fallbackCopy(val, showDone);
        });
      } else {
        fallbackCopy(val, showDone);
      }
    });
  }

  function fallbackCopy(text, cb) {
    var input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      cb();
    } catch (e) {
      // Clipboard blocked
    }
    document.body.removeChild(input);
  }

  /* ---------------- Static Mailto Composer ---------------- */
  function initMailtoComposer() {
    var form = document.getElementById("mailto-composer");
    var feedback = document.getElementById("composer-feedback");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements.name.value || "").trim();
      var subject = (form.elements.subject.value || "").trim();
      var message = (form.elements.message.value || "").trim();

      if (!name || !subject || !message) {
        if (feedback) {
          feedback.textContent = "Veuillez renseigner votre nom, l'objet et votre message.";
          feedback.classList.add("is-error");
        }
        return;
      }

      if (feedback) {
        feedback.classList.remove("is-error");
        feedback.textContent = "Ouverture de votre client de messagerie avec le message pré-rempli...";
      }

      var body = "Bonjour Amadou,\n\n" + message + "\n\nCordialement,\n" + name;
      var href =
        "mailto:amadouit223@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = href;
    });
  }

  /* ---------------- Footer Year ---------------- */
  function initYear() {
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initFilters();
    initModal();
    initCopyEmail();
    initMailtoComposer();
    initYear();
  });
})();
