// ===== Portfolio main script =====
(function () {
  const S = window.SITE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Theme ---------- */
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem("ap-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    rootEl.setAttribute("data-theme", savedTheme);
  }
  const themeBtn = $("#theme");
  const syncTheme = () => {
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(rootEl.getAttribute("data-theme") === "light"));
    }
  };
  syncTheme();
  themeBtn?.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    rootEl.setAttribute("data-theme", next);
    localStorage.setItem("ap-theme", next);
    syncTheme();
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menu");
  const navList = $("#nav-list");
  const closeMenu = () => {
    navList?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  };
  menuBtn?.addEventListener("click", () => {
    const open = navList?.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });
  $$("#nav-list a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!navList?.classList.contains("open")) return;
    if (!e.target.closest("header.nav")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Rotator (single instance) ---------- */
  const rotEl = $("#rotator");
  const roles = Array.isArray(S.roles) && S.roles.length
    ? S.roles
    : ["Backend Applied AI Engineer", "Python Backend Engineer", "Applied AI Engineer", "GenAI Engineer"];

  if (rotEl && !window.__akashRotatorStarted) {
    window.__akashRotatorStarted = true;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const word = roles[roleIdx % roles.length];

      if (!deleting) {
        charIdx += 1;
        rotEl.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          return setTimeout(tick, 1700);
        }
        return setTimeout(tick, 48);
      } else {
        charIdx -= 1;
        rotEl.textContent = word.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx += 1;
          return setTimeout(tick, 260);
        }
        return setTimeout(tick, 22);
      }
    };

    rotEl.textContent = "";
    setTimeout(tick, 500);
  }

  /* ---------- Render Skills ---------- */
  const skillsGrid = $("#skills-grid");
  if (skillsGrid && S.skills && !skillsGrid.dataset.rendered) {
    skillsGrid.dataset.rendered = "1";
    skillsGrid.innerHTML = Object.entries(S.skills).map(([category, items], idx) => {
      const wide = idx === 0 ? " span-2" : "";
      return `
        <article class="card skill-card${wide}">
          <div class="skill-card-head">
            <h3>${category}</h3>
            <span class="skill-count">${items.length}</span>
          </div>
          <ul class="skill-list">
            ${items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `;
    }).join("");
  }

  /* ---------- Projects ---------- */
  const projectsGrid = $("#projects-grid");

  const classifyProject = (project) => {
    const text = `${project.name || ""} ${project.domain || ""} ${(project.stack || []).join(" ")}`.toLowerCase();
    if (text.includes("machine learning") && !text.includes("generative")) return "ml";
    if (
      text.includes("applied ai") ||
      text.includes("rag") ||
      text.includes("voice") ||
      text.includes("git")
    ) return "ai";
    return "backend";
  };

  const renderProjects = (filter = "all") => {
    if (!projectsGrid || !Array.isArray(S.projects)) return;
    projectsGrid.dataset.rendered = "1";

    const list = filter === "all"
      ? S.projects
      : S.projects.filter((p) => classifyProject(p) === filter);

    projectsGrid.innerHTML = list.map((project, idx) => {
      // In 'all' view: first 2 featured cards span full width, remaining 6 form 3x2 grid
      // In filtered views: single or 3-item backend list spans first card
      let isWide = false;
      if (filter === "all") {
        isWide = idx === 0 || idx === 1;
      } else if (list.length === 1) {
        isWide = true;
      } else if (filter === "backend" && idx === 0) {
        isWide = true;
      }

      const flows = [project.flow, project.flow2]
        .filter(Boolean)
        .map((flow, fIdx) => `
          <div class="flow">
            <span class="flow-label">${fIdx === 0 ? "Pipeline" : "Voice Flow"}</span>
            ${flow.map((step, i) => `${i ? "<i>→</i>" : ""}<span>${step}</span>`).join("")}
          </div>
        `)
        .join("");

      return `
        <article class="card project-card${project.feature ? " feature-card" : ""}${isWide ? " is-wide" : ""}">
          <div class="project-top">
            <div class="domain">${project.domain || ""}</div>
            ${project.feature ? `<span class="tag feature-tag">${project.demo ? "Public Demo" : "Production"}</span>` : ""}
          </div>

          <h3>${project.name || ""}</h3>

          ${project.problem ? `<p class="problem"><strong>Problem</strong>${project.problem}</p>` : ""}
          ${project.mine ? `<p class="mine"><strong>Contribution</strong>${project.mine}</p>` : ""}
          ${flows}
          ${project.out ? `<div class="outcome"><strong>Impact</strong>${project.out}</div>` : ""}

          ${project.stack ? `
            <div class="tags stack-tags">
              ${project.stack.map((tech) => `<span class="tag">${tech}</span>`).join("")}
            </div>
          ` : ""}

          ${project.demo ? `
            <div class="btns card-btns">
              <a class="btn btn-primary btn-small" href="${project.demo}" target="_blank" rel="noopener">
                Open Interactive Sandbox Demo
              </a>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  };

  renderProjects("all");

  $$("#project-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#project-filters .filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  /* ---------- Render Resumes ---------- */
  const resumeGrid = $("#resume-grid");
  if (resumeGrid && Array.isArray(S.resumes) && !resumeGrid.dataset.rendered) {
    resumeGrid.dataset.rendered = "1";
    resumeGrid.innerHTML = S.resumes.map((resume, idx) => {
      const primary = idx === 0;
      const wide = primary ? " is-wide" : "";
      return `
        <article class="card resume-card${primary ? " primary-resume" : ""}${wide}">
          <div class="resume-top">
            <span class="tag">${primary ? "Primary Resume" : "Role Resume"}</span>
          </div>
          <h3>${resume.title}</h3>
          <p class="meta">${resume.desc || ""}</p>
          <div class="btns card-btns">
            <a class="btn ${primary ? "btn-primary" : ""}" href="${resume.file}" target="_blank" rel="noopener">
              View / Download PDF
            </a>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ---------- KPI Counters ---------- */
  const counters = $$("[data-counter]");
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";

    const target = parseFloat(el.dataset.counter);
    const decimals = parseInt(el.dataset.decimal || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = (target * eased).toFixed(decimals);
      el.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      counters.forEach((counter) => counterObserver.observe(counter));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }
  }

  /* ---------- Scroll progress + active nav + back-to-top ---------- */
  const progressBar = $("#progress");
  const topBtn = $("#top");
  const navLinks = $$("#nav-list a");
  const sections = $$("main section[id]");

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    if (topBtn) {
      topBtn.classList.toggle("show", scrollTop > 420);
    }

    let currentId = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 120) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
