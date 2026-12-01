(function () {
  "use strict";

  const DATA = window.MED_WIKI_DATA || { systems: [], articles: [], vignettes: [] };
  const ARTICLES = DATA.articles || [];
  const SYSTEMS = DATA.systems || [];
  const VIGNETTES = DATA.vignettes || [];

  // Lookup Maps
  const articleById = new Map();
  const articleByTitleLower = new Map();
  const symptomIndex = new Map(); // normalized symptom -> { label, articles[] }

  const toArr = (v) => (Array.isArray(v) ? v : v ? [v] : []);

  ARTICLES.forEach((a) => {
    a.symptoms = toArr(a.symptoms);
    a.redFlags = toArr(a.redFlags);
    a.tags = toArr(a.tags);
    a.sources = toArr(a.sources);
    a.backlinks = toArr(a.backlinks);
    articleById.set(a.id, a);
    articleByTitleLower.set(a.title.toLowerCase(), a);
    a.symptoms.forEach((s) => {
      const key = s.trim().toLowerCase();
      if (!symptomIndex.has(key)) {
        symptomIndex.set(key, { label: s.trim(), slug: slugify(s), articles: [] });
      }
      symptomIndex.get(key).articles.push(a);
    });
  });

  const ALL_SYMPTOMS = Array.from(symptomIndex.values()).sort(
    (a, b) => b.articles.length - a.articles.length || a.label.localeCompare(b.label)
  );

  // DOM References
  const sidebarEl = document.getElementById("sidebar");
  const sidebarContentEl = document.getElementById("sidebarContent");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const menuToggle = document.getElementById("menuToggle");
  const mainEl = document.getElementById("mainContent");
  const tocRail = document.getElementById("tocRail");
  const tocContent = document.getElementById("tocContent");
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const modeButtons = Array.from(document.querySelectorAll(".seg-btn"));

  // Command Palette DOM
  const cmdTrigger = document.getElementById("cmdTrigger");
  const mobileSearchTab = document.getElementById("mobileSearchTab");
  const cmdModal = document.getElementById("cmdModal");
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdClose = document.getElementById("cmdClose");
  const cmdResults = document.getElementById("cmdResults");

  // Persistent State
  const MODULES = window.MED_WIKI_MODULES || { osceChecklists: [], pharmacologyTraps: [] };
  const ALL_SYSTEMS_META = DATA.allSystems || SYSTEMS;
  let readingMode = localStorage.getItem("medwiki-mode") || "ward"; // ward | highyield | study
  let bookmarks = loadJson("medwiki-bookmarks", []);
  let recents = loadJson("medwiki-recents", []);
  let masteryMap = loadJson("medwiki-mastery", {}); // { id: "review" | "shaky" | "ready" }
  let collapsedSystems = loadJson("medwiki-collapsed", {
    cardiovascular: true,
    respiratory: true,
    "gi-liver": true,
    "haem-immuno-id": true
  });
  let dashTierFilter = "all"; // all | 1 | 2 | 3
  let dashMasteryFilter = "all"; // all | review | shaky | ready
  let activeArticleTab = "all"; // all | workup | path | cases
  let quizOrder = [];
  let quizPos = 0;
  let quizFilter = "all";
  let quizTierFilter = "all";
  let quizBlindMode = localStorage.getItem("medwiki-quiz-blind") === "true";
  let clozeMode = localStorage.getItem("medwiki-cloze") === "true";
  let compareLeftId = "acute-kidney-injury";
  let compareRightId = "chronic-kidney-disease";
  let quizDoneCount = 0;

  // Medical Abbreviation & Synonym Dictionary for Smart Command Palette Search
  const MED_SYNONYMS = {
    sob: "dyspnoea",
    gerd: "gord",
    ccf: "heart failure",
    chf: "heart failure",
    "heart attack": "acute coronary",
    mi: "myocardial infarction",
    htn: "hypertension",
    pe: "pulmonary embolism",
    dvt: "thrombosis",
    pud: "peptic ulcer",
    ibd: "inflammatory bowel",
    bph: "prostatic hyperplasia",
    uti: "urinary tract",
    aaa: "aortic aneurysm",
    sle: "lupus",
    ra: "rheumatoid",
    af: "atrial fibrillation",
    osa: "sleep apnoea",
    crc: "colorectal",
    tb: "tuberculosis",
    std: "sexually transmissible",
    "kidney stone": "renal stones",
    nephrolithiasis: "renal stones",
    "blood clot": "thrombosis",
    clot: "thrombosis"
  };

  function expandQueryTerms(rawQuery) {
    let q = rawQuery.trim().toLowerCase();
    Object.entries(MED_SYNONYMS).forEach(([abbr, expansion]) => {
      const re = new RegExp(`\\b${abbr}\\b`, "g");
      if (re.test(q)) q = q.replace(re, expansion);
    });
    return q.split(/\s+/).filter(Boolean);
  }
  let fcPool = [];
  let fcPos = 0;
  let fcFlipped = false;
  let fcSystemFilter = "all";
  let fcTierFilter = "all";
  let dueMap = loadJson("medwiki-due", {}); // { articleId: timestampMs }
  let selectedSymptomSlugs = [];
  let scrollSpyCleanup = null;

  function isDueToday(id) {
    if (!dueMap[id]) return false;
    return Date.now() >= dueMap[id];
  }

  function scheduleReview(id, level) {
    const days = level === "review" ? 1 : level === "shaky" ? 3 : 14;
    dueMap[id] = Date.now() + days * 86400000;
    saveJson("medwiki-due", dueMap);
  }

  function getDueArticles() {
    return ARTICLES.filter((a) => isDueToday(a.id));
  }

  function getTierBadge(tier) {
    if (tier === 1) return `<span class="badge badge-tier1" title="Tier 1: Ward Emergency / Must-Know">T1 Ward</span>`;
    if (tier === 3) return `<span class="badge badge-tier3" title="Tier 3: Preclinical / Specialty Foundation">T3 Found.</span>`;
    return `<span class="badge badge-tier2" title="Tier 2: Core Clinical Rotation">T2 Core</span>`;
  }

  function exportStudyBackup() {
    const pearls = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("medwiki-pearl-")) pearls[k] = localStorage.getItem(k);
    }
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), bookmarks, masteryMap, dueMap, pearls }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `med-wiki-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importStudyBackup(file, onDone) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(parsed.bookmarks)) {
          bookmarks = parsed.bookmarks;
          saveJson("medwiki-bookmarks", bookmarks);
        }
        if (parsed.masteryMap && typeof parsed.masteryMap === "object") {
          masteryMap = parsed.masteryMap;
          saveJson("medwiki-mastery", masteryMap);
        }
        if (parsed.dueMap && typeof parsed.dueMap === "object") {
          dueMap = parsed.dueMap;
          saveJson("medwiki-due", dueMap);
        }
        if (parsed.pearls && typeof parsed.pearls === "object") {
          Object.entries(parsed.pearls).forEach(([k, v]) => {
            if (k.startsWith("medwiki-pearl-")) localStorage.setItem(k, String(v));
          });
        }
        scheduleSyncPush();
        if (onDone) onDone(true);
      } catch {
        if (onDone) onDone(false);
      }
    };
    reader.readAsText(file);
  }

  // Floating AMBOSS-style WikiLink Hover Popover
  const popoverEl = document.createElement("div");
  popoverEl.className = "wikilink-popover hidden";
  document.body.appendChild(popoverEl);

  document.addEventListener("mouseover", (e) => {
    const link = e.target.closest("a.wikilink[data-article-id]");
    if (!link) return;
    const target = articleById.get(link.getAttribute("data-article-id"));
    if (!target) return;
    const isAcute = /acute|urgent|emerg/i.test(target.acuity);
    popoverEl.innerHTML = `
      <div class="wikilink-popover-top">
        <strong>${escapeHtml(target.title)}</strong>
        <span class="badge ${isAcute ? "badge-acute" : "badge-muted"}">${escapeHtml(target.acuity)}</span>
      </div>
      <p>${escapeHtml(target.oneLiner)}</p>
      ${target.snapshotManagement ? `<div class="wikilink-popover-tx"><strong>Key Tx:</strong> ${escapeHtml(target.snapshotManagement)}</div>` : ""}
    `;
    popoverEl.classList.remove("hidden");
    const rect = link.getBoundingClientRect();
    const popW = 310;
    const left = Math.min(window.innerWidth - popW - 14, Math.max(12, rect.left));
    const top = rect.bottom + 8 + 140 > window.innerHeight ? Math.max(12, rect.top - 150) : rect.bottom + 8;
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a.wikilink[data-article-id]")) {
      popoverEl.classList.add("hidden");
    }
  });

  function setMastery(id, level) {
    if (masteryMap[id] === level) {
      delete masteryMap[id];
      delete dueMap[id];
      saveJson("medwiki-due", dueMap);
    } else {
      masteryMap[id] = level;
      scheduleReview(id, level);
    }
    saveJson("medwiki-mastery", masteryMap);
    scheduleSyncPush();
    renderSidebar(getHash());
  }

  function getMasteryDot(id) {
    const m = masteryMap[id];
    if (m === "ready") return `<span class="mastery-dot dot-green" title="Ward Ready"></span>`;
    if (m === "shaky") return `<span class="mastery-dot dot-amber" title="Shaky"></span>`;
    if (m === "review") return `<span class="mastery-dot dot-red" title="Needs Review"></span>`;
    return "";
  }

  function loadJson(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  // ---------------- Theme ----------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("medwiki-theme", theme);
    const isDark = theme === "dark";
    themeIconSun.classList.toggle("hidden", isDark);
    themeIconMoon.classList.toggle("hidden", !isDark);
  }

  const initialTheme =
    localStorage.getItem("medwiki-theme") ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // ---------------- 3-Way Reading Mode ----------------
  function setMode(mode) {
    readingMode = mode;
    localStorage.setItem("medwiki-mode", mode);
    document.body.classList.remove("mode-ward", "mode-highyield", "mode-study");
    document.body.classList.add(`mode-${mode}`);
    modeButtons.forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
  }
  setMode(readingMode);

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.dataset.mode);
      renderRoute();
    });
  });

  // ---------------- Mobile Sidebar ----------------
  function closeSidebar() {
    sidebarEl.classList.remove("open");
    sidebarBackdrop.classList.add("hidden");
  }
  menuToggle.addEventListener("click", () => {
    const open = sidebarEl.classList.toggle("open");
    sidebarBackdrop.classList.toggle("hidden", !open);
  });
  sidebarBackdrop.addEventListener("click", closeSidebar);

  // ---------------- Bookmarks & Recents ----------------
  function isBookmarked(id) {
    return bookmarks.includes(id);
  }
  function toggleBookmark(id) {
    if (isBookmarked(id)) {
      bookmarks = bookmarks.filter((x) => x !== id);
    } else {
      bookmarks = [id, ...bookmarks.filter((x) => x !== id)].slice(0, 20);
    }
    saveJson("medwiki-bookmarks", bookmarks);
    scheduleSyncPush();
    renderSidebar(getHash());
  }
  function pushRecent(id) {
    recents = [id, ...recents.filter((x) => x !== id)].slice(0, 6);
    saveJson("medwiki-recents", recents);
  }

  // ---------------- Markdown + Flowchart + :::case Renderer ----------------
  function formatInline(text) {
    let s = escapeHtml(text);

    // [[WikiLinks]] (decode &amp; before matching so titles with '&' resolve cleanly)
    s = s.replace(/\[\[([^\]]+)\]\]/g, (_, target) => {
      const cleanHtml = target.trim();
      const cleanRaw = cleanHtml.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      const match =
        articleByTitleLower.get(cleanRaw.toLowerCase()) ||
        ARTICLES.find((a) => a.title.toLowerCase().includes(cleanRaw.toLowerCase()));
      if (match) {
        return `<a class="wikilink" data-article-id="${match.id}" href="#${match.systemSlug}/${match.id}">${cleanHtml}</a>`;
      }
      return `<span class="wikilink">${cleanHtml}</span>`;
    });

    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function renderFlowchart(lines) {
    const nodes = [];
    lines.forEach((raw) => {
      const l = raw.trim();
      if (!l) return;
      if (l.startsWith("STEP:")) {
        nodes.push({ type: "step", text: l.slice(5).trim() });
      } else if (l.startsWith("BRANCH:")) {
        const parts = l
          .slice(7)
          .split("|")
          .map((p) => p.trim())
          .filter(Boolean);
        nodes.push({ type: "branch", parts });
      } else if (l.startsWith("ALERT:")) {
        nodes.push({ type: "alert", text: l.slice(6).trim() });
      } else {
        nodes.push({ type: "step", text: l });
      }
    });

    let html = `<div class="flowchart"><div class="fc-label">Clinical Decision Algorithm</div>`;
    nodes.forEach((n, idx) => {
      if (idx > 0) html += `<div class="fc-connector"></div>`;
      if (n.type === "step") {
        html += `<div class="fc-step">${formatInline(n.text)}</div>`;
      } else if (n.type === "alert") {
        html += `<div class="fc-alert">${formatInline(n.text)}</div>`;
      } else if (n.type === "branch") {
        html += `<div class="fc-branches">`;
        n.parts.forEach((p) => {
          const arrowIdx = p.indexOf("→");
          if (arrowIdx !== -1) {
            const head = p.slice(0, arrowIdx).trim();
            const body = p.slice(arrowIdx + 1).trim();
            html += `<div class="fc-branch-card"><div class="fc-branch-head">${formatInline(head)}</div><div class="fc-branch-body">${formatInline(body)}</div></div>`;
          } else {
            html += `<div class="fc-branch-card"><div class="fc-branch-body">${formatInline(p)}</div></div>`;
          }
        });
        html += `</div>`;
      }
    });
    html += `</div>`;
    return html;
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    const headings = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // ```flowchart block
      if (/^\s*```flowchart\s*$/i.test(line)) {
        i++;
        const fcLines = [];
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
          fcLines.push(lines[i]);
          i++;
        }
        i++;
        out.push(renderFlowchart(fcLines));
        continue;
      }

      // :::case Title ... ::: block (Open Vignette & Questions, Hidden Answer!)
      const caseMatch = line.match(/^\s*:::case\s+(.+)$/i);
      if (caseMatch) {
        const title = caseMatch[1].trim();
        i++;
        const inner = [];
        while (i < lines.length && !/^\s*:::\s*$/.test(lines[i])) {
          inner.push(lines[i]);
          i++;
        }
        i++;
        const renderedInner = renderMarkdown(inner.join("\n")).html;
        out.push(`
          <div class="case-card">
            <div class="case-card-header">
              <span class="case-card-title">${formatInline(title)}</span>
              <span class="badge badge-live">Self-Test Case</span>
            </div>
            <div class="case-card-body">${renderedInner}</div>
          </div>
        `);
        continue;
      }

      // <details> block (Answer reveal inside case or standalone)
      if (/^\s*<details>\s*$/i.test(line)) {
        i++;
        let summary = "Reveal Answer";
        const innerLines = [];
        while (i < lines.length && !/^\s*<\/details>\s*$/i.test(lines[i])) {
          const sm = lines[i].match(/^\s*<summary>(.*)<\/summary>\s*$/i);
          if (sm) summary = sm[1];
          else innerLines.push(lines[i]);
          i++;
        }
        i++;
        out.push(
          `<details><summary>${formatInline(summary)}</summary><div class="details-body">${renderMarkdown(innerLines.join("\n")).html}</div></details>`
        );
        continue;
      }

      // Standalone Markdown Image ![Caption](src) or Obsidian ![[file.png|Caption]] (groups consecutive images)
      const isImgLine = (l) =>
        /^\s*!\[[^\]]*\]\([^)]+\)\s*$/.test(l) || /^\s*!\[\[[^\]]+\]\]\s*$/.test(l);
      if (isImgLine(line)) {
        const figs = [];
        while (i < lines.length && isImgLine(lines[i])) {
          const rawImg = lines[i].trim();
          let src = "";
          let caption = "";
          const mdM = rawImg.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
          const obsM = rawImg.match(/^!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/);
          if (mdM) {
            caption = mdM[1].trim();
            src = mdM[2].trim();
          } else if (obsM) {
            src = obsM[1].trim();
            caption = (obsM[2] || "").trim();
          }
          if (src && !/^(https?:|data:|\/|\.\.?\/|images\/)/i.test(src)) {
            src = `images/${src}`;
          }
          const safeSrc = escapeHtml(src);
          const safeCap = escapeHtml(caption);
          figs.push(`
            <figure class="clinical-figure">
              <div class="clinical-figure-wrap">
                <img src="${safeSrc}" alt="${safeCap || "Clinical diagram"}" loading="lazy" data-zoom-src="${safeSrc}" data-zoom-cap="${safeCap}" />
                <span class="zoom-hint" aria-hidden="true">⤢ Zoom</span>
              </div>
              ${safeCap ? `<figcaption class="clinical-caption" data-caption="${safeCap}">${formatInline(caption)}</figcaption>` : ""}
            </figure>
          `);
          i++;
        }
        out.push(figs.length > 1 ? `<div class="clinical-gallery">${figs.join("")}</div>` : figs[0]);
        continue;
      }

      // HR
      if (/^\s*---+\s*$/.test(line)) {
        out.push("<hr />");
        i++;
        continue;
      }

      // Headings
      const hMatch = line.match(/^(#{2,3})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const text = hMatch[2].trim();
        const hid = slugify(text);
        if (level === 2) headings.push({ id: hid, text });
        out.push(`<h${level} id="${hid}">${formatInline(text)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          qLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        out.push(`<blockquote><p>${qLines.map(formatInline).join("<br />")}</p></blockquote>`);
        continue;
      }

      // Table
      if (
        line.trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])
      ) {
        const headers = line.trim().slice(1, -1).split("|").map((c) => c.trim());
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(lines[i].trim().slice(1, -1).split("|").map((c) => c.trim()));
          i++;
        }
        let tbl = '<div class="table-wrap"><table><thead><tr>';
        headers.forEach((h) => (tbl += `<th>${formatInline(h)}</th>`));
        tbl += "</tr></thead><tbody>";
        rows.forEach((r) => {
          tbl += "<tr>";
          r.forEach((c) => (tbl += `<td>${formatInline(c)}</td>`));
          tbl += "</tr>";
        });
        tbl += "</tbody></table></div>";
        out.push(tbl);
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        let html = "<ul>";
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          const indent = lines[i].match(/^(\s*)/)[1].length;
          const content = lines[i].replace(/^\s*[-*]\s+/, "");
          if (indent >= 2) {
            html = html.replace(/<\/li>$/, "");
            html += `<ul><li>${formatInline(content)}</li>`;
            i++;
            while (i < lines.length && /^\s{2,}[-*]\s+/.test(lines[i])) {
              html += `<li>${formatInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`;
              i++;
            }
            html += "</ul></li>";
          } else {
            html += `<li>${formatInline(content)}</li>`;
            i++;
          }
        }
        html += "</ul>";
        out.push(html);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+/.test(line)) {
        let html = "<ol>";
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          html += `<li>${formatInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`;
          i++;
        }
        html += "</ol>";
        out.push(html);
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^(#{2,3})\s+/.test(lines[i]) &&
        !/^>\s?/.test(lines[i]) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i]) &&
        !/^\s*---+\s*$/.test(lines[i]) &&
        !/^\s*<details>/i.test(lines[i]) &&
        !/^\s*:::case/i.test(lines[i]) &&
        !/^\s*```flowchart/i.test(lines[i])
      ) {
        pLines.push(lines[i]);
        i++;
      }
      if (pLines.length) out.push(`<p>${pLines.map(formatInline).join(" ")}</p>`);
    }

    return { html: out.join("\n"), headings };
  }

  // ---------------- Study Mode Curtains ----------------
  function wrapStudySections(container) {
    if (readingMode !== "study") return;
    const targets = ["pathophysiology", "investigations", "management"];
    Array.from(container.querySelectorAll("h2")).forEach((h2) => {
      const lower = h2.textContent.toLowerCase();
      if (!targets.some((t) => lower.includes(t))) return;

      const wrapper = document.createElement("div");
      wrapper.className = "study-curtain blurred";
      const inner = document.createElement("div");
      inner.className = "curtain-inner";

      let node = h2.nextSibling;
      const toMove = [];
      while (node && !(node.nodeType === 1 && (node.tagName === "H2" || node.tagName === "HR"))) {
        toMove.push(node);
        node = node.nextSibling;
      }
      if (!toMove.length) return;

      h2.parentNode.insertBefore(wrapper, toMove[0]);
      toMove.forEach((n) => inner.appendChild(n));
      wrapper.appendChild(inner);

      const overlay = document.createElement("div");
      overlay.className = "curtain-overlay";
      overlay.innerHTML = `<span>Click to reveal ${escapeHtml(h2.textContent)}</span>`;
      overlay.addEventListener("click", () => wrapper.classList.remove("blurred"));
      wrapper.appendChild(overlay);
    });
  }

  // ---------------- Sidebar ----------------
  function renderSidebar(activeHash) {
    const isActive = (h) => activeHash === h;
    let html = `
      <a href="#home" class="nav-link ${isActive("home") || !activeHash ? "active" : ""}">
        <span class="nav-link-left"><span>Dashboard</span></span>
        <span class="nav-count">${ARTICLES.length}</span>
      </a>
      <a href="#symptoms" class="nav-link ${activeHash.startsWith("symptoms") ? "active" : ""}">
        <span class="nav-link-left"><span>Symptoms → DDx</span></span>
        <span class="nav-count">${ALL_SYMPTOMS.length}</span>
      </a>
      <a href="#emergencies" class="nav-link ${isActive("emergencies") ? "active" : ""}">
        <span class="nav-link-left"><span>Ward Emergencies</span></span>
        <span class="nav-count">${ARTICLES.filter((a) => a.tier === 1).length}</span>
      </a>
      <a href="#quiz" class="nav-link ${isActive("quiz") ? "active" : ""}">
        <span class="nav-link-left"><span>Case Quiz</span></span>
        <span class="nav-count">${VIGNETTES.length}</span>
      </a>
      <a href="#flashcards" class="nav-link ${isActive("flashcards") ? "active" : ""}">
        <span class="nav-link-left"><span>Flashcards</span></span>
        <span class="nav-count">${ARTICLES.length * 5}</span>
      </a>
      <a href="#compare" class="nav-link ${isActive("compare") ? "active" : ""}">
        <span class="nav-link-left"><span>Compare Diagnoses</span></span>
      </a>
      <a href="#graph" class="nav-link ${isActive("graph") ? "active" : ""}">
        <span class="nav-link-left"><span>Knowledge Graph</span></span>
      </a>
      <a href="#osce" class="nav-link ${isActive("osce") ? "active" : ""}">
        <span class="nav-link-left"><span>OSCE &amp; History</span></span>
      </a>
      <a href="#pharmacology" class="nav-link ${isActive("pharmacology") ? "active" : ""}">
        <span class="nav-link-left"><span>Drug Traps</span></span>
      </a>
      <a href="#mnemonics" class="nav-link ${isActive("mnemonics") ? "active" : ""}">
        <span class="nav-link-left"><span>Triads &amp; Memory Tricks</span></span>
        <span class="nav-count">${(MODULES.triadsAndMnemonics || []).length}</span>
      </a>
      <a href="#toolkit" class="nav-link ${isActive("toolkit") ? "active" : ""}">
        <span class="nav-link-left"><span>AU Labs &amp; Calculators</span></span>
      </a>
      <a href="#builder" class="nav-link ${isActive("builder") ? "active" : ""}">
        <span class="nav-link-left"><span>+ New Page Builder</span></span>
      </a>
    `;

    // Bookmarks
    const starredArticles = bookmarks.map((id) => articleById.get(id)).filter(Boolean);
    if (starredArticles.length) {
      html += `<div class="nav-label">Bookmarked</div>`;
      starredArticles.forEach((a) => {
        html += `
          <a href="#${a.systemSlug}/${a.id}" class="nav-link nav-child-link ${isActive(`${a.systemSlug}/${a.id}`) ? "active" : ""}">
            <span class="nav-link-left"><span>★ ${escapeHtml(a.title)}</span></span>
          </a>
        `;
      });
    }

    // Collapsible Organ Systems
    html += `<div class="nav-label">Organ Systems</div>`;
    const activeSysSlug = activeHash.includes("/") ? activeHash.split("/")[0] : "";
    SYSTEMS.forEach((sys) => {
      const list = ARTICLES.filter((a) => a.systemSlug === sys.slug);
      const isCollapsed = collapsedSystems[sys.slug] && activeSysSlug !== sys.slug && activeHash !== `system/${sys.slug}`;
      html += `<div class="nav-group ${isCollapsed ? "collapsed" : ""}" data-sysgroup="${sys.slug}">`;
      html += `
        <div class="nav-sys-row">
          <button class="nav-chevron" data-toggle-sys="${sys.slug}" aria-label="Toggle ${escapeHtml(sys.name)}" title="Expand/collapse">▾</button>
          <a href="#system/${sys.slug}" class="nav-link ${isActive(`system/${sys.slug}`) ? "active" : ""}" style="font-weight:600;flex:1;margin-bottom:0;">
            <span class="nav-link-left">
              <span class="nav-dot" style="background:${sys.color || "#0d9488"}"></span>
              <span>${escapeHtml(sys.name)}</span>
            </span>
            <span class="nav-count">${list.length}</span>
          </a>
        </div>
      `;
      if (list.length) {
        html += `<div class="nav-children">`;
        list.forEach((a) => {
          html += `
            <a href="#${a.systemSlug}/${a.id}" class="nav-link nav-child-link ${isActive(`${a.systemSlug}/${a.id}`) ? "active" : ""}">
              <span class="nav-link-left"><span>${escapeHtml(a.title)}</span></span>
              ${getMasteryDot(a.id)}
            </a>
          `;
        });
        html += `</div>`;
      } else {
        html += `<div class="nav-children"><div class="nav-empty-note">Ready to distill</div></div>`;
      }
      html += `</div>`;
    });

    sidebarContentEl.innerHTML = html;

    sidebarContentEl.querySelectorAll("[data-toggle-sys]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const slug = btn.getAttribute("data-toggle-sys");
        const grp = sidebarContentEl.querySelector(`.nav-group[data-sysgroup="${slug}"]`);
        if (!grp) return;
        const nowCollapsed = grp.classList.toggle("collapsed");
        collapsedSystems[slug] = nowCollapsed;
        saveJson("medwiki-collapsed", collapsedSystems);
      });
    });
  }

  // ---------------- Right Sticky TOC + Scroll-Spy ----------------
  function renderToc(article, headings) {
    if (!article || !headings.length) {
      tocRail.classList.add("hidden");
      return;
    }
    tocRail.classList.remove("hidden");
    const starred = isBookmarked(article.id);
    tocContent.innerHTML = `
      <div class="toc-title">On This Page</div>
      <ul class="toc-list">
        ${headings
          .map(
            (h, i) =>
              `<li><a class="toc-link ${i === 0 ? "active" : ""}" href="javascript:void(0)" data-toc="${h.id}">${escapeHtml(h.text)}</a></li>`
          )
          .join("")}
      </ul>
      <div class="toc-actions">
        <button id="tocBookmarkBtn" class="toc-btn ${starred ? "starred" : ""}">
          <span>${starred ? "★ Bookmarked" : "☆ Bookmark Page"}</span>
        </button>
        <button id="tocPrintBtn" class="toc-btn">
          <span>Print / Save Cheat Sheet</span>
        </button>
        <a href="#toolkit" class="toc-btn" style="text-decoration:none;">
          <span>AU Normal Lab Ranges</span>
        </a>
      </div>
    `;

    tocContent.querySelectorAll("[data-toc]").forEach((a) => {
      a.addEventListener("click", () => {
        const el = document.getElementById(a.getAttribute("data-toc"));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.getElementById("tocBookmarkBtn").addEventListener("click", () => {
      toggleBookmark(article.id);
      renderToc(article, headings);
    });
    document.getElementById("tocPrintBtn").addEventListener("click", () => window.print());

    // Scroll-spy
    const onScroll = () => {
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 110) current = h.id;
      }
      tocContent.querySelectorAll(".toc-link").forEach((l) => {
        l.classList.toggle("active", l.getAttribute("data-toc") === current);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    scrollSpyCleanup = () => window.removeEventListener("scroll", onScroll);
  }

  // ---------------- View 1: Dashboard Home ----------------
  function renderHome() {
    tocRail.classList.add("hidden");
    const recentArticles = recents.map((id) => articleById.get(id)).filter(Boolean);

    let html = `
      <div class="dash-header">
        <div>
          <h1>Clinical Reference</h1>
          <p>${ARTICLES.length} distilled diagnoses · ${VIGNETTES.length} self-test vignettes · Obsidian-compatible Markdown vault</p>
        </div>
        <div class="dash-actions">
          <button class="btn" id="dashSearchBtn">⌘K Search</button>
          <a href="#quiz" class="btn btn-primary">Start Case Quiz</a>
        </div>
      </div>

      <div class="quick-bento">
        <a href="#emergencies" class="bento-action">
          <div class="bento-icon" style="background:var(--danger-bg);color:var(--danger);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <strong>Ward Emergencies &amp; Red Flags</strong>
          <span>All ${ARTICLES.filter((a) => a.tier === 1).length} Tier-1 must-know emergencies &amp; red flags in one view.</span>
        </a>
        <a href="#flashcards" class="bento-action">
          <div class="bento-icon" style="background:var(--study-soft);color:var(--study);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
          </div>
          <strong>Auto Flashcards (${ARTICLES.length * 5})</strong>
          <span>Zero-effort flip cards generated straight from your pages.</span>
        </a>
        <a href="#osce" class="bento-action">
          <div class="bento-icon" style="background:var(--accent-soft);color:var(--accent-text);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <strong>OSCE &amp; Drug Traps</strong>
          <span>Interactive history/exam checklists &amp; lethal prescribing traps.</span>
        </a>
        <a href="#mnemonics" class="bento-action">
          <div class="bento-icon" style="background:var(--study-soft);color:var(--study);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 20 2 20 12 2"/></svg>
          </div>
          <strong>Triads &amp; Memory Tricks (${(MODULES.triadsAndMnemonics || []).length})</strong>
          <span>Classic clinical triads, pentads &amp; symptom mnemonics with Recall Quiz.</span>
        </a>
      </div>
    `;

    const dueArticles = getDueArticles();
    if (dueArticles.length) {
      html += `
        <div class="red-flags-box" style="background:var(--study-soft);border-color:var(--study-border);border-left-color:var(--study);margin-bottom:18px;">
          <div class="red-flags-title" style="color:var(--study);">⏰ Spaced Repetition — Due for Review Today (${dueArticles.length})</div>
          <div class="pill-row">
            ${dueArticles.map((a) => `<a href="#${a.systemSlug}/${a.id}" class="symptom-pill" style="background:var(--surface);">${escapeHtml(a.title)}</a>`).join("")}
            <button class="btn btn-primary" id="drillDueBtn" style="height:28px;font-size:12px;">Drill Due Flashcards →</button>
          </div>
        </div>
      `;
    }

    if (recentArticles.length) {
      html += `<div class="section-heading"><span>Recently Viewed</span></div><div class="pill-row" style="margin-bottom:8px;">`;
      recentArticles.forEach((a) => {
        html += `<a href="#${a.systemSlug}/${a.id}" class="symptom-pill">${escapeHtml(a.title)}</a>`;
      });
      html += `</div>`;
    }

    // Clickable Mastery Progress Bar + Export/Import Backup
    const totalA = ARTICLES.length || 1;
    const readyCount = ARTICLES.filter((a) => masteryMap[a.id] === "ready").length;
    const shakyCount = ARTICLES.filter((a) => masteryMap[a.id] === "shaky").length;
    const reviewCount = ARTICLES.filter((a) => masteryMap[a.id] === "review").length;
    html += `
      <div class="mastery-bar-card">
        <div style="font-size:13px;font-weight:700;">Ward Readiness</div>
        <div class="mastery-progress-track">
          <div class="mp-green" style="width:${(readyCount / totalA) * 100}%"></div>
          <div class="mp-amber" style="width:${(shakyCount / totalA) * 100}%"></div>
          <div class="mp-red" style="width:${(reviewCount / totalA) * 100}%"></div>
        </div>
        <div class="pill-row">
          <button class="filter-pill ${dashMasteryFilter === "ready" ? "active" : ""}" data-mfilter="ready"><span class="mastery-dot dot-green"></span> ${readyCount} Ready</button>
          <button class="filter-pill ${dashMasteryFilter === "shaky" ? "active" : ""}" data-mfilter="shaky"><span class="mastery-dot dot-amber"></span> ${shakyCount} Shaky</button>
          <button class="filter-pill ${dashMasteryFilter === "review" ? "active" : ""}" data-mfilter="review"><span class="mastery-dot dot-red"></span> ${reviewCount} Review</button>
          <button class="filter-pill" id="dashSyncBtn" title="Automatic free sync across PC, iPhone & iPad">☁️ Cloud Sync</button>
          <button class="filter-pill" id="exportBackupBtn" title="Download backup of Mastery, Bookmarks & Ward Pearls">Export Backup</button>
          <label class="filter-pill" style="cursor:pointer;" title="Restore backup JSON">Import<input type="file" id="importBackupInput" accept=".json" class="hidden" /></label>
        </div>
      </div>
    `;

    html += `<div class="section-heading"><span>Organ Systems</span></div><div class="system-grid">`;
    SYSTEMS.forEach((sys) => {
      const count = ARTICLES.filter((a) => a.systemSlug === sys.slug).length;
      html += `
        <a href="#system/${sys.slug}" class="system-card ${count === 0 ? "empty" : ""}" style="--sys-color:${sys.color}">
          <div class="system-card-top">
            <h3>${escapeHtml(sys.name)}</h3>
            <span class="badge ${count > 0 ? "badge-live" : "badge-muted"}">${count > 0 ? `${count} pages` : "Next batch"}</span>
          </div>
          <p>${escapeHtml(sys.description)}</p>
        </a>
      `;
    });
    html += `</div>`;

    const filteredArticles = ARTICLES.filter((a) => {
      const tierOk = dashTierFilter === "all" || String(a.tier || 2) === String(dashTierFilter);
      const mastOk = dashMasteryFilter === "all" || masteryMap[a.id] === dashMasteryFilter;
      return tierOk && mastOk;
    });

    html += `
      <div class="section-heading">
        <span>Clinical Pages (${filteredArticles.length} / ${ARTICLES.length})</span>
      </div>
      <div class="filter-bar">
        <button class="filter-pill ${dashTierFilter === "all" ? "active" : ""}" data-tfilter="all">All Tiers</button>
        <button class="filter-pill ${dashTierFilter === "1" ? "active" : ""}" data-tfilter="1">Tier 1 · Ward Emergency (${ARTICLES.filter((a) => a.tier === 1).length})</button>
        <button class="filter-pill ${dashTierFilter === "2" ? "active" : ""}" data-tfilter="2">Tier 2 · Core Clinical (${ARTICLES.filter((a) => a.tier === 2).length})</button>
        <button class="filter-pill ${dashTierFilter === "3" ? "active" : ""}" data-tfilter="3">Tier 3 · Foundation (${ARTICLES.filter((a) => a.tier === 3).length})</button>
        ${dashMasteryFilter !== "all" ? `<button class="filter-pill" data-mfilter="all">Clear Mastery Filter ✕</button>` : ""}
      </div>
      <div class="article-list">
    `;

    if (!filteredArticles.length) {
      html += `<div class="symptoms-strip"><p style="margin:0;color:var(--text-muted);">No pages match this filter yet — try marking diagnoses as Review/Shaky/Ward Ready on any page!</p></div>`;
    } else {
      filteredArticles.forEach((a) => {
        html += `
          <a href="#${a.systemSlug}/${a.id}" class="article-card">
            <div class="article-card-top">
              <h3>${getMasteryDot(a.id)} ${escapeHtml(a.title)}</h3>
              <div class="pill-row">
                ${getTierBadge(a.tier)}
                <span class="badge badge-live">${escapeHtml(a.system)}</span>
              </div>
            </div>
            <p>${escapeHtml(a.oneLiner)}</p>
            <div class="pill-row">
              ${(a.symptoms || []).slice(0, 4).map((s) => `<span class="symptom-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </a>
        `;
      });
    }
    html += `</div>`;

    mainEl.innerHTML = html;
    const dashBtn = document.getElementById("dashSearchBtn");
    if (dashBtn) dashBtn.addEventListener("click", openCmdPalette);
    const dueBtn = document.getElementById("drillDueBtn");
    if (dueBtn) {
      dueBtn.addEventListener("click", () => {
        fcTierFilter = "due";
        fcSystemFilter = "all";
        initFlashcardPool();
        window.location.hash = "#flashcards";
      });
    }

    mainEl.querySelectorAll("[data-tfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashTierFilter = btn.getAttribute("data-tfilter");
        renderHome();
      });
    });
    mainEl.querySelectorAll("[data-mfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-mfilter");
        dashMasteryFilter = dashMasteryFilter === val ? "all" : val;
        renderHome();
      });
    });
    const dashSyncBtn = document.getElementById("dashSyncBtn");
    if (dashSyncBtn) dashSyncBtn.addEventListener("click", openSyncModal);
    document.getElementById("exportBackupBtn").addEventListener("click", exportStudyBackup);
    document.getElementById("importBackupInput").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      importStudyBackup(f, (ok) => {
        alert(ok ? "Study backup restored (Mastery, Bookmarks & Ward Pearls)!" : "Invalid backup JSON file.");
        renderRoute();
      });
    });
  }

  // ---------------- View 2: System Page ----------------
  function renderSystem(slug) {
    tocRail.classList.add("hidden");
    const sys = SYSTEMS.find((s) => s.slug === slug);
    if (!sys) return renderHome();
    const list = ARTICLES.filter((a) => a.systemSlug === slug);

    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>${escapeHtml(sys.name)}</span></nav>
      <div class="article-header">
        <h1>${escapeHtml(sys.name)}</h1>
        <p class="article-oneliner">${escapeHtml(sys.description)}</p>
      </div>
    `;

    if (!list.length) {
      html += `<div class="symptoms-strip"><p style="margin:0;color:var(--text-secondary);">No diagnoses distilled into <strong>${escapeHtml(sys.name)}</strong> yet. Your Year 1 RemNote lectures for this block are ready in <code>Source-notes/</code> — ask Antigravity to distill this system next!</p></div>`;
    } else {
      html += `<div class="article-list">`;
      list.forEach((a) => {
        const isAcute = /acute|urgent|emerg/i.test(a.acuity);
        html += `
          <a href="#${a.systemSlug}/${a.id}" class="article-card">
            <div class="article-card-top">
              <h3>${escapeHtml(a.title)}</h3>
              <span class="badge ${isAcute ? "badge-acute" : "badge-muted"}">${escapeHtml(a.acuity)}</span>
            </div>
            <p>${escapeHtml(a.oneLiner)}</p>
            <div class="pill-row">
              ${(a.symptoms || []).slice(0, 5).map((s) => `<span class="symptom-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </a>
        `;
      });
      html += `</div>`;
    }

    mainEl.innerHTML = html;
  }

  // ---------------- Clinician-First Section Reordering & Tab Classifier ----------------
  function classifySection(headingText) {
    const h = headingText.toLowerCase();
    if (/overview|algorithm|triage|definition|classification|diagnostic pathway/.test(h)) return { order: 1, tab: "workup" };
    if (/investigation|lab|staging/.test(h)) return { order: 2, tab: "workup", checkable: true };
    if (/management|treatment/.test(h)) return { order: 3, tab: "workup", checkable: true };
    if (/symptom|presentation|glomerular vs|major|key renal/.test(h)) return { order: 4, tab: "path" };
    if (/differential/.test(h)) return { order: 5, tab: "path" };
    if (/pathophysiology|grading/.test(h)) return { order: 6, tab: "path" };
    if (/trap|pearl/.test(h)) return { order: 7, tab: "path" };
    if (/vignette|self-test|case/.test(h)) return { order: 8, tab: "cases" };
    return { order: 5, tab: "path" };
  }

  function buildClinicianOrderedBody(md) {
    const raw = String(md || "").replace(/\r\n/g, "\n");
    const parts = raw.split(/(?=^##\s+)/m).filter((p) => p.trim());
    const sections = parts.map((chunk, idx) => {
      const firstLine = chunk.split("\n")[0] || "";
      const title = firstLine.replace(/^##\s+/, "").trim();
      const meta = classifySection(title);
      const cleaned = chunk.replace(/\n---\s*$/, "").trim();
      return { title, chunk: cleaned, order: meta.order, tab: meta.tab, checkable: !!meta.checkable, origIdx: idx };
    });

    sections.sort((a, b) => a.order - b.order || a.origIdx - b.origIdx);

    const renderedSections = sections.map((sec) => {
      const parsed = renderMarkdown(sec.chunk);
      return {
        ...sec,
        html: parsed.html,
        headings: parsed.headings
      };
    });

    return renderedSections;
  }

  // ---------------- View 3: Diagnosis Article (Clinician-First Order!) ----------------
  function renderArticle(id) {
    const a = articleById.get(id);
    if (!a) return renderHome();
    pushRecent(a.id);

    const orderedSections = buildClinicianOrderedBody(a.body || "");
    const visibleSections =
      activeArticleTab === "all"
        ? orderedSections
        : orderedSections.filter((s) => s.tab === activeArticleTab);

    const allVisibleHeadings = visibleSections.flatMap((s) => s.headings);
    const caseCount = VIGNETTES.filter((v) => v.articleId === a.id).length;
    const isAcute = /acute|urgent|emerg/i.test(a.acuity);
    const currentMastery = masteryMap[a.id] || "";
    const pearlKey = `medwiki-pearl-${a.id}`;
    const savedPearl = localStorage.getItem(pearlKey) || "";

    let html = `
      <nav class="breadcrumb">
        <a href="#home">Dashboard</a> <span>/</span>
        <a href="#system/${a.systemSlug}">${escapeHtml(a.system)}</a> <span>/</span>
        <span>${escapeHtml(a.title)}</span>
      </nav>

      <header class="article-header">
        <div class="article-title-row">
          <h1>${escapeHtml(a.title)}</h1>
          <button id="mobileStarBtn" class="icon-btn" title="Bookmark diagnosis" aria-label="Bookmark">${isBookmarked(a.id) ? "★" : "☆"}</button>
        </div>
        <p class="article-oneliner">${escapeHtml(a.oneLiner)}</p>

        <div class="article-header-meta">
          <div class="pill-row">
            <span class="badge badge-live">${escapeHtml(a.system)}</span>
            <span class="badge ${isAcute ? "badge-acute" : "badge-muted"}">${escapeHtml(a.acuity)}</span>
            <span class="badge badge-muted">${escapeHtml(a.category)} · ${escapeHtml(a.year)}</span>
          </div>

          <!-- Spaced-Repetition Confidence / Mastery Tracker -->
          <div class="mastery-group" role="group" aria-label="Mastery confidence">
            <button class="mastery-btn ${currentMastery === "review" ? "active" : ""}" data-mastery="review"><span class="mastery-dot dot-red"></span>Review</button>
            <button class="mastery-btn ${currentMastery === "shaky" ? "active" : ""}" data-mastery="shaky"><span class="mastery-dot dot-amber"></span>Shaky</button>
            <button class="mastery-btn ${currentMastery === "ready" ? "active" : ""}" data-mastery="ready"><span class="mastery-dot dot-green"></span>Ward Ready</button>
          </div>
        </div>

        ${
          a.symptoms && a.symptoms.length
            ? `<div class="header-symptoms">
                <span class="header-symptoms-label">Symptoms:</span>
                ${a.symptoms.map((s) => `<a href="#symptoms/${slugify(s)}" class="symptom-pill">${escapeHtml(s)}</a>`).join("")}
               </div>`
            : ""
        }
      </header>
    `;

    if (readingMode === "study") {
      document.body.classList.toggle("cloze-active", clozeMode);
      html += `
        <div class="mode-banner study">
          <span>Study Mode — ${clozeMode ? "Cloze Blanks ON (tap any hidden bold buzzword to reveal)" : "Sections hidden for active recall"}</span>
          <div class="pill-row">
            <button class="btn" id="toggleClozeBtn" style="height:30px;font-size:12px;">${clozeMode ? "Cloze Blanks: ON" : "Cloze Blanks: OFF"}</button>
            <button class="btn btn-primary" id="revealAllBtn" style="height:30px;font-size:12px;">Reveal All</button>
          </div>
        </div>
      `;
    } else if (readingMode === "highyield") {
      document.body.classList.remove("cloze-active");
      html += `
        <div class="mode-banner highyield">
          <span>High-Yield Scan Mode — Buzzwords, cutoffs &amp; exam traps are spotlighted.</span>
        </div>
      `;
    } else {
      document.body.classList.remove("cloze-active");
    }

    // 1. RED FLAGS FIRST (What can kill the patient!)
    if (a.redFlags && a.redFlags.length) {
      html += `
        <section class="red-flags-box" aria-label="Red Flags">
          <div class="red-flags-title">⚠ Red Flags — Do Not Miss</div>
          <ul>${a.redFlags.map((rf) => `<li>${formatInline(rf)}</li>`).join("")}</ul>
        </section>
      `;
    }

    // 2. WARD SNAPSHOT 4-TILE BENTO STRIP
    if (a.snapshotClassic || a.snapshotFirstLine || a.snapshotGoldStandard || a.snapshotManagement) {
      html += `
        <section class="snapshot-grid" aria-label="Ward Snapshot">
          <div class="snapshot-tile"><div class="snapshot-label">Classic Presentation</div><div class="snapshot-value">${escapeHtml(a.snapshotClassic)}</div></div>
          <div class="snapshot-tile"><div class="snapshot-label">First-Line Workup</div><div class="snapshot-value">${escapeHtml(a.snapshotFirstLine)}</div></div>
          <div class="snapshot-tile"><div class="snapshot-label">Gold Standard / Confirm</div><div class="snapshot-value">${escapeHtml(a.snapshotGoldStandard)}</div></div>
          <div class="snapshot-tile"><div class="snapshot-label">Cornerstone Management</div><div class="snapshot-value">${escapeHtml(a.snapshotManagement)}</div></div>
        </section>
      `;
    }

    // 2b. AUTO-INJECTED ON-PAGE CLASSIC TRIADS & MEMORY TRICKS
    const pageTriads = (MODULES.triadsAndMnemonics || []).filter((t) => t.linkId === a.id);
    if (pageTriads.length) {
      html += `<section class="article-mnemonic-stack" aria-label="Memory Tricks and Triads">`;
      pageTriads.forEach((t) => {
        html += `
          <div class="article-mnemonic-card">
            <div class="article-mnemonic-head">
              <span class="badge badge-mnemonic">${escapeHtml(t.type)} · Memory Trick</span>
              <strong>${escapeHtml(t.name)}</strong>
              <span class="mnemonic-code">${escapeHtml(t.mnemonic)}</span>
            </div>
            <div class="triad-nodes">
              ${t.items.map((it, idx) => `<div class="triad-node-pill"><span class="triad-num">${idx + 1}</span><span>${escapeHtml(it)}</span></div>`).join("")}
            </div>
            <div class="article-mnemonic-pearl">${escapeHtml(t.pearl)}</div>
          </div>
        `;
      });
      html += `</section>`;
    }

    // 3. CLINICIAN-FIRST 4-TAB SWITCHER
    html += `
      <div class="section-tabs" role="tablist">
        <button class="sec-tab ${activeArticleTab === "all" ? "active" : ""}" data-tab="all">Full Page</button>
        <button class="sec-tab ${activeArticleTab === "workup" ? "active" : ""}" data-tab="workup">Workup &amp; Treatment</button>
        <button class="sec-tab ${activeArticleTab === "path" ? "active" : ""}" data-tab="path">Presentation &amp; Path</button>
        <button class="sec-tab ${activeArticleTab === "cases" ? "active" : ""}" data-tab="cases">Self-Test Cases (${caseCount})</button>
      </div>
    `;

    // 4. ORDERED PROSE SECTIONS
    html += `<article class="prose" id="articleProse">`;
    visibleSections.forEach((sec) => {
      html += `<section class="prose-section" data-checkable="${sec.checkable ? "1" : "0"}">${sec.html}</section>`;
    });
    html += `</article>`;

    // 5. PER-PAGE MY WARD PEARLS SCRATCHPAD (shown on Full Page & Cases tabs)
    if (activeArticleTab === "all" || activeArticleTab === "cases") {
      html += `
        <section class="pearls-box">
          <div class="pearls-head">
            <div>
              <strong>My Ward Pearls &amp; Personal Notes</strong>
              <div class="pearls-status" id="pearlStatus">${savedPearl ? "Saved locally on this device" : "Jot down consultant pearls — auto-saves offline"}</div>
            </div>
            <button class="btn" id="copyPearlBtn" style="height:30px;font-size:12px;">Copy Markdown</button>
          </div>
          <textarea id="pearlTextarea" class="pearls-textarea" placeholder="e.g. Consultant pearl from ward round, local hospital protocol, mnemonic…">${escapeHtml(savedPearl)}</textarea>
        </section>
      `;
    }

    // 6. AUTOMATIC BACKLINKS ("Connected Conditions" — Obsidian style!)
    const backlinkArticles = (a.backlinks || []).map((bid) => articleById.get(bid)).filter(Boolean);
    if (backlinkArticles.length) {
      html += `
        <section class="backlinks-box">
          <div class="backlinks-title">Connected Conditions (Referenced By ${backlinkArticles.length})</div>
          <div class="pill-row">
            ${backlinkArticles
              .map((b) => `<a class="wikilink" data-article-id="${b.id}" href="#${b.systemSlug}/${b.id}">${escapeHtml(b.title)}</a>`)
              .join("")}
          </div>
        </section>
      `;
    }

    // 7. PREVIOUS / NEXT SYSTEM NAVIGATION
    const sysList = ARTICLES.filter((x) => x.systemSlug === a.systemSlug);
    const curIdx = sysList.findIndex((x) => x.id === a.id);
    const prevArt = curIdx > 0 ? sysList[curIdx - 1] : null;
    const nextArt = curIdx >= 0 && curIdx < sysList.length - 1 ? sysList[curIdx + 1] : null;
    if (prevArt || nextArt) {
      html += `<nav class="prev-next-grid" aria-label="Previous and next diagnosis">`;
      html += prevArt
        ? `<a class="pn-card" href="#${prevArt.systemSlug}/${prevArt.id}"><small>← Previous in ${escapeHtml(a.system)}</small><strong>${escapeHtml(prevArt.title)}</strong></a>`
        : `<div></div>`;
      html += nextArt
        ? `<a class="pn-card pn-right" href="#${nextArt.systemSlug}/${nextArt.id}"><small>Next in ${escapeHtml(a.system)} →</small><strong>${escapeHtml(nextArt.title)}</strong></a>`
        : `<div></div>`;
      html += `</nav>`;
    }

    if (a.sources && a.sources.length) {
      html += `
        <footer class="sources-box">
          <strong>Source Notes &amp; Lectures</strong>
          <ul>${a.sources.map((src) => `<li>${escapeHtml(src)}</li>`).join("")}</ul>
          <div style="margin-top:8px;">Markdown source: <code>${escapeHtml(a.filePath)}</code></div>
        </footer>
      `;
    }

    mainEl.innerHTML = html;
    renderToc(a, allVisibleHeadings);

    // Wire 4-Tab Switcher
    mainEl.querySelectorAll(".sec-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeArticleTab = btn.getAttribute("data-tab");
        renderArticle(id);
      });
    });

    // Wire Mastery Confidence Buttons
    mainEl.querySelectorAll(".mastery-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMastery(a.id, btn.getAttribute("data-mastery"));
        renderArticle(id);
      });
    });

    // Wire OSCE Click-to-Tick Checklists inside Investigations & Management
    mainEl.querySelectorAll('.prose-section[data-checkable="1"] li').forEach((li) => {
      li.classList.add("osce-check");
      li.title = "Click to tick off during ward round or OSCE practice";
      li.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        li.classList.toggle("checked");
      });
    });

    // Wire Study Mode curtains, RemNote-style Cloze Blanks & Reveal All
    const proseEl = document.getElementById("articleProse");
    if (proseEl) {
      wrapStudySections(proseEl);
      if (readingMode === "study") {
        proseEl.querySelectorAll("strong").forEach((st) => {
          if (st.closest(".case-card")) return;
          st.classList.add("cloze-blank");
          st.title = "Click to reveal cloze buzzword";
          st.addEventListener("click", (e) => {
            if (!clozeMode) return;
            e.stopPropagation();
            st.classList.toggle("revealed");
          });
        });
      }
    }

    const clozeBtn = document.getElementById("toggleClozeBtn");
    if (clozeBtn) {
      clozeBtn.addEventListener("click", () => {
        clozeMode = !clozeMode;
        localStorage.setItem("medwiki-cloze", String(clozeMode));
        renderArticle(id);
      });
    }

    const revealBtn = document.getElementById("revealAllBtn");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        mainEl.querySelectorAll(".study-curtain.blurred").forEach((el) => el.classList.remove("blurred"));
        mainEl.querySelectorAll("strong.cloze-blank").forEach((el) => el.classList.add("revealed"));
        mainEl.querySelectorAll("details").forEach((d) => (d.open = true));
      });
    }

    // Bookmark button
    document.getElementById("mobileStarBtn").addEventListener("click", (e) => {
      toggleBookmark(a.id);
      e.currentTarget.textContent = isBookmarked(a.id) ? "★" : "☆";
      renderToc(a, allVisibleHeadings);
    });

    // Ward Pearls auto-save + copy
    const ta = document.getElementById("pearlTextarea");
    const status = document.getElementById("pearlStatus");
    if (ta && status) {
      ta.addEventListener("input", () => {
        localStorage.setItem(pearlKey, ta.value);
        scheduleSyncPush();
        status.textContent = getSyncToken() ? "Saved & syncing to cloud ✓" : "Saved locally on this device ✓";
      });
      document.getElementById("copyPearlBtn").addEventListener("click", () => {
        const mdOut = `### Ward Pearls — ${a.title}\n${ta.value || "(empty)"}`;
        if (navigator.clipboard) navigator.clipboard.writeText(mdOut);
        status.textContent = "Copied as Markdown ✓";
      });
    }
  }

  // ---------------- View 4: Multi-Symptom Differential Narrowing Engine ----------------
  function renderSymptoms(selectedSlug) {
    tocRail.classList.add("hidden");
    if (selectedSlug && !selectedSymptomSlugs.includes(selectedSlug)) {
      selectedSymptomSlugs = [selectedSlug];
    }

    let query = "";

    const drawView = () => {
      const ql = query.trim().toLowerCase();
      const selectedObjs = selectedSymptomSlugs
        .map((sl) => ALL_SYMPTOMS.find((s) => s.slug === sl))
        .filter(Boolean);

      // Rank diagnoses by how many selected symptoms they match!
      let rankedHtml = "";
      if (selectedObjs.length > 0) {
        const scoreMap = new Map();
        selectedObjs.forEach((so) => {
          so.articles.forEach((a) => {
            if (!scoreMap.has(a.id)) scoreMap.set(a.id, { a, matched: [] });
            scoreMap.get(a.id).matched.push(so.label);
          });
        });

        const ranked = Array.from(scoreMap.values()).sort(
          (x, y) => y.matched.length - x.matched.length || (x.a.tier || 2) - (y.a.tier || 2)
        );

        rankedHtml = `
          <div class="section-heading">
            <span>Ranked Differentials (${ranked.length} matches)</span>
          </div>
          <div class="article-list" style="margin-bottom:24px;">
            ${ranked
              .map(({ a, matched }) => {
                const fullMatch = matched.length === selectedObjs.length;
                return `
                  <a href="#${a.systemSlug}/${a.id}" class="article-card" style="${fullMatch ? "border-color:var(--accent-border);" : ""}">
                    <div class="article-card-top">
                      <h3>${escapeHtml(a.title)}</h3>
                      <div class="pill-row">
                        <span class="badge ${fullMatch ? "badge-live" : "badge-muted"}">Matches ${matched.length}/${selectedObjs.length}</span>
                        ${getTierBadge(a.tier)}
                        <span class="badge badge-muted">${escapeHtml(a.system)}</span>
                      </div>
                    </div>
                    <p>${escapeHtml(a.oneLiner)}</p>
                    <div class="pill-row">
                      ${matched.map((m) => `<span class="symptom-pill" style="background:var(--accent-soft);color:var(--accent-text);">✓ ${escapeHtml(m)}</span>`).join("")}
                    </div>
                  </a>
                `;
              })
              .join("")}
          </div>
        `;
      }

      const filteredSyms = ALL_SYMPTOMS.filter(
        (s) =>
          !ql ||
          s.label.toLowerCase().includes(ql) ||
          s.articles.some((a) => a.title.toLowerCase().includes(ql))
      );

      document.getElementById("symSelectedBar").innerHTML = selectedObjs.length
        ? `<div class="filter-bar" style="margin-bottom:14px;">
             <span style="font-size:12px;font-weight:700;color:var(--text-muted);">Active Symptoms:</span>
             ${selectedObjs
               .map(
                 (s) =>
                   `<button class="filter-pill active" data-rem-sym="${s.slug}">${escapeHtml(s.label)} ✕</button>`
               )
               .join("")}
             <button class="filter-pill" id="clearSymsBtn">Clear All</button>
           </div>`
        : "";

      document.getElementById("symRankedArea").innerHTML = rankedHtml;

      document.getElementById("symptomGrid").innerHTML = filteredSyms
        .map((s) => {
          const isSel = selectedSymptomSlugs.includes(s.slug);
          return `
            <button class="system-card" data-toggle-sym="${s.slug}" style="text-align:left;cursor:pointer;font-family:inherit;--sys-color:${isSel ? "var(--accent)" : "var(--border)"};${isSel ? "border-color:var(--accent);background:var(--accent-soft);" : ""}">
              <div class="system-card-top">
                <h3>${isSel ? "✓ " : ""}${escapeHtml(s.label)}</h3>
                <span class="badge ${isSel ? "badge-live" : "badge-muted"}">${s.articles.length} DDx</span>
              </div>
              <p>${s.articles.map((a) => escapeHtml(a.title)).join(" · ")}</p>
            </button>
          `;
        })
        .join("");

      document.querySelectorAll("[data-toggle-sym]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sl = btn.getAttribute("data-toggle-sym");
          if (selectedSymptomSlugs.includes(sl)) {
            selectedSymptomSlugs = selectedSymptomSlugs.filter((x) => x !== sl);
          } else {
            selectedSymptomSlugs = [...selectedSymptomSlugs, sl];
          }
          drawView();
        });
      });

      document.querySelectorAll("[data-rem-sym]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sl = btn.getAttribute("data-rem-sym");
          selectedSymptomSlugs = selectedSymptomSlugs.filter((x) => x !== sl);
          drawView();
        });
      });

      const clr = document.getElementById("clearSymsBtn");
      if (clr) {
        clr.addEventListener("click", () => {
          selectedSymptomSlugs = [];
          drawView();
        });
      }
    };

    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Symptoms → Differentials</span></nav>
      <div class="article-header">
        <h1>Multi-Symptom Differential Engine</h1>
        <p class="article-oneliner">Tap 1, 2, or 3+ presenting symptoms together (e.g. Fever + Flank pain, or Dyspnoea + Oedema) to narrow and rank matching diagnoses.</p>
      </div>
      <div id="symSelectedBar"></div>
      <div id="symRankedArea"></div>
      <div class="section-heading"><span>Select Presenting Symptoms (${ALL_SYMPTOMS.length} indexed)</span></div>
      <div style="margin-bottom:14px;">
        <input id="symptomFilterInput" type="search" placeholder="Filter symptoms (e.g. flank, oedema, haematuria, fever, chest pain)…"
          style="width:100%;height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:14px;outline:none;" />
      </div>
      <div id="symptomGrid" class="system-grid"></div>
    `;

    drawView();
    document.getElementById("symptomFilterInput").addEventListener("input", (e) => {
      query = e.target.value;
      drawView();
    });
  }

  // ---------------- View 5: Random Case Quiz ----------------
  function initQuizPool() {
    const pool = quizFilter === "all" ? [...VIGNETTES] : VIGNETTES.filter((v) => v.systemSlug === quizFilter);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    quizOrder = pool;
    quizPos = 0;
  }

  function renderQuiz() {
    tocRail.classList.add("hidden");
    if (!quizOrder.length) initQuizPool();

    const current = quizOrder[quizPos];
    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Random Case Quiz</span></nav>
      <div class="dash-header" style="margin-bottom:14px;">
        <div>
          <h1>Clinical Case Quiz</h1>
          <p>Active recall from your Year 1–4 clinical vignettes · Case ${quizOrder.length ? quizPos + 1 : 0} of ${quizOrder.length} · Completed this session: ${quizDoneCount}</p>
        </div>
        <div class="dash-actions">
          <button class="btn ${quizBlindMode ? "btn-primary" : ""}" id="quizBlindBtn" title="Hide organ system & title hints until answer is revealed">${quizBlindMode ? "Blind Mode: ON" : "Blind Mode: OFF"}</button>
          <button class="btn" id="quizShuffleBtn">Shuffle</button>
          <button class="btn btn-primary" id="quizNextBtn">Next Case →</button>
        </div>
      </div>

      <div class="pill-row" style="margin-bottom:18px;">
        <button class="symptom-pill ${quizFilter === "all" ? "active" : ""}" data-qfilter="all" style="${quizFilter === "all" ? "background:var(--accent-soft);border-color:var(--accent-border);color:var(--accent-text);" : ""}">All Systems (${VIGNETTES.length})</button>
        ${SYSTEMS.filter((s) => VIGNETTES.some((v) => v.systemSlug === s.slug))
          .map((s) => {
            const c = VIGNETTES.filter((v) => v.systemSlug === s.slug).length;
            const act = quizFilter === s.slug;
            return `<button class="symptom-pill" data-qfilter="${s.slug}" style="${act ? "background:var(--accent-soft);border-color:var(--accent-border);color:var(--accent-text);" : ""}">${escapeHtml(s.name)} (${c})</button>`;
          })
          .join("")}
      </div>
    `;

    if (!current) {
      html += `<div class="symptoms-strip"><p style="margin:0;">No vignettes found for this filter.</p></div>`;
    } else {
      html += `
        <div class="case-card">
          <div class="case-card-header">
            <span class="case-card-title">${quizBlindMode ? `Mystery Clinical Case #${quizPos + 1}` : escapeHtml(current.title)}</span>
            ${quizBlindMode ? `<span class="badge badge-muted">Blind Reasoning</span>` : `<span class="badge badge-live">${escapeHtml(current.system)}</span>`}
          </div>
          <div class="case-card-body prose">
            ${renderMarkdown(current.prompt).html}
            <details id="quizAnswerDetails">
              <summary>Reveal Answer &amp; Clinical Reasoning</summary>
              <div class="details-body">
                ${renderMarkdown(current.answer).html}
                <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span style="font-size:12.5px;color:var(--text-muted);">Source Diagnosis: <strong>${escapeHtml(current.articleTitle)}</strong></span>
                  <a href="#${current.systemSlug}/${current.articleId}" class="btn" style="height:30px;font-size:12px;">Open Full Page →</a>
                </div>
              </div>
            </details>
          </div>
        </div>
      `;
    }

    mainEl.innerHTML = html;

    document.getElementById("quizBlindBtn").addEventListener("click", () => {
      quizBlindMode = !quizBlindMode;
      localStorage.setItem("medwiki-quiz-blind", String(quizBlindMode));
      renderQuiz();
    });

    document.getElementById("quizShuffleBtn").addEventListener("click", () => {
      initQuizPool();
      renderQuiz();
    });

    mainEl.querySelectorAll("[data-qfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizFilter = btn.getAttribute("data-qfilter");
        initQuizPool();
        renderQuiz();
      });
    });

    document.getElementById("quizNextBtn").addEventListener("click", () => {
      if (quizOrder.length) {
        quizPos = (quizPos + 1) % quizOrder.length;
        renderQuiz();
      }
    });

    const ansDetails = document.getElementById("quizAnswerDetails");
    if (ansDetails) {
      let counted = false;
      ansDetails.addEventListener("toggle", () => {
        if (ansDetails.open && !counted) {
          counted = true;
          quizDoneCount++;
        }
      });
    }
  }

  // ---------------- View 6: Ward Toolkit (AU Normal Labs + Calculators) ----------------
  const AU_LABS = [
    {
      group: "UEC & Renal (Australian SI)",
      rows: [
        ["Sodium (Na⁺)", "135 – 145 mmol/L", "Hyponatraemia <135; Hypernatraemia >145"],
        ["Potassium (K⁺)", "3.5 – 5.2 mmol/L", "URGENT ECG if > 6.0 mmol/L (or rapid rise)"],
        ["Chloride (Cl⁻)", "95 – 110 mmol/L", "Used for Anion Gap"],
        ["Bicarbonate (HCO₃⁻)", "22 – 32 mmol/L", "Low in metabolic acidosis"],
        ["Urea", "3.0 – 8.0 mmol/L", "Also rises in GI bleed, dehydration, steroids"],
        ["Creatinine (Adult)", "M: 60–110 · F: 45–90 μmol/L", "AKI: ≥26.5 μmol/L in 48h or ≥1.5× baseline"],
        ["eGFR (CKD-EPI)", "≥ 90 mL/min/1.73m²", "CKD: <60 for ≥3 months (or damage marker)"],
        ["Urine ACR", "< 3 mg/mmol", "3–30 microalbuminuria; >30 macroalbuminuria"]
      ]
    },
    {
      group: "VBG / ABG & Acid-Base",
      rows: [
        ["pH", "7.35 – 7.45", "<7.35 acidaemia; >7.45 alkalaemia"],
        ["PaCO₂", "35 – 45 mmHg", "Respiratory component"],
        ["HCO₃⁻ (Blood Gas)", "22 – 26 mmol/L", "Metabolic component"],
        ["Base Excess", "-2 to +2 mmol/L", "Negative in metabolic acidosis"],
        ["Lactate", "< 2.0 mmol/L", "Tissue hypoperfusion / sepsis marker"],
        ["Anion Gap", "8 – 16 mmol/L", "Na − (Cl + HCO₃); HAGMA > 16"]
      ]
    },
    {
      group: "FBC, Bone, Iron & LFTs",
      rows: [
        ["Haemoglobin (Hb)", "M: 130–170 · F: 115–155 g/L", "CKD EPO target: 110–120 g/L"],
        ["WCC / Platelets", "WCC 4–11 · Plt 150–400 ×10⁹/L", "Infection / marrow / thrombocytopenia"],
        ["Corrected Calcium", "2.10 – 2.60 mmol/L", "Ca + 0.02 × (40 − Albumin)"],
        ["Phosphate (PO₄³⁻)", "0.75 – 1.50 mmol/L", "Elevated in CKD-MBD"],
        ["Magnesium (Mg²⁺)", "0.70 – 1.10 mmol/L", "Monitor BD in post-obstructive diuresis"],
        ["Albumin", "35 – 50 g/L", "Low in nephrotic syndrome, cirrhosis, malnutrition"],
        ["Ferritin", "30 – 300 μg/L", "Normal/high with low TSAT = functional Fe def in CKD"]
      ]
    },
    {
      group: "Cardiovascular Biomarkers & Targets",
      rows: [
        ["High-Sensitivity Troponin", "Lab-specific (<99th %ile)", "Serial rise/fall defines acute myocardial injury / MI"],
        ["BNP / NT-proBNP", "BNP < 100 pg/mL", "High NPV to exclude heart failure"],
        ["LVEF (Echocardiogram)", "≥ 50% (Normal/HFpEF)", "HFrEF ≤ 40% · HFmrEF 41–49% · ICD threshold < 35%"],
        ["Mean Arterial Pressure (MAP)", "70 – 100 mmHg", "Target ≥ 65 mmHg for end-organ / renal perfusion"],
        ["Clinic BP Target", "≤ 140/90 (≤ 130/80 DM/CKD)", "Hypertensive emergency: >180/120 + acute organ injury"]
      ]
    },
    {
      group: "Respiratory, Spirometry & Pleural Fluid",
      rows: [
        ["SpO₂ Target", "94–98% (88–92% in COPD)", "Avoid hyperoxia in hypercapnic COPD"],
        ["Spirometry FEV₁ / FVC", "≥ 0.70 (normal)", "< 0.70 = Obstructive; Asthma reversibility >12% & >200 mL"],
        ["Mean Pulm Artery Pressure", "~15 mmHg (normal)", "RHC PCWP separates pre- vs post-capillary PH"],
        ["Pleural Effusion (Light's)", "Prot/S >0.5 · LDH/S >0.6", "Any ONE positive = Exudate (else Transudate)"],
        ["Epworth Sleepiness Scale", "≤ 10 / 24 (normal)", "> 10 = excessive daytime sleepiness (screen, not Dx)"]
      ]
    },
    {
      group: "GI, Liver & Coagulation (Australian SI)",
      rows: [
        ["ALT / AST", "ALT < 40 · AST < 35 U/L", "Injury markers (NOT synthetic function!); AST:ALT >2 = alcohol"],
        ["ALP / GGT", "ALP 30–110 · GGT < 50 U/L", "Both ↑ = hepatobiliary; ↑ALP + normal GGT = bone"],
        ["Bilirubin (Total)", "< 20 μmol/L", "Jaundice clinically visible > 35–50 μmol/L"],
        ["INR / PT", "0.9 – 1.2 (target 2–3 Warfarin)", "Extrinsic (FVII) — MOST sensitive for ACUTE liver failure!"],
        ["APTT", "25 – 35 seconds", "Intrinsic pathway (XII, XI, IX, VIII) & UFH monitoring"],
        ["MCV (RBC Volume)", "80 – 100 fL", "<80 Microcytic (IDA/Thal) · >100 Macrocytic (B₁₂/Folate/EtOH)"]
      ]
    }
  ];

  function renderToolkit() {
    tocRail.classList.add("hidden");
    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Ward Toolkit</span></nav>
      <div class="article-header">
        <h1>Ward Toolkit — AU Labs &amp; Calculators</h1>
        <p class="article-oneliner">Australian SI adult reference ranges and instant offline bedside calculators.</p>
      </div>

      <div class="section-heading"><span>Bedside Calculators (Australian SI)</span></div>
      <div class="calc-grid">
        <div class="calc-card">
          <h3>Corrected Calcium</h3>
          <p class="calc-sub">Ca + 0.02 × (40 − Albumin) · Normal: 2.10–2.60 mmol/L</p>
          <div class="calc-fields">
            <div class="calc-field"><label>Measured Ca (mmol/L)</label><input id="cCa" type="number" step="0.01" value="2.00" /></div>
            <div class="calc-field"><label>Albumin (g/L)</label><input id="cAlb" type="number" step="1" value="28" /></div>
          </div>
          <div class="calc-output" id="outCa">Corrected Ca: 2.24 mmol/L</div>
        </div>

        <div class="calc-card">
          <h3>Anion Gap</h3>
          <p class="calc-sub">Na − (Cl + HCO₃) · Normal: 8–16 mmol/L</p>
          <div class="calc-fields" style="grid-template-columns:1fr 1fr 1fr;">
            <div class="calc-field"><label>Na⁺</label><input id="agNa" type="number" value="140" /></div>
            <div class="calc-field"><label>Cl⁻</label><input id="agCl" type="number" value="102" /></div>
            <div class="calc-field"><label>HCO₃⁻</label><input id="agHco3" type="number" value="16" /></div>
          </div>
          <div class="calc-output" id="outAg">Anion Gap: 22 mmol/L (High AG — HAGMA)</div>
        </div>

        <div class="calc-card">
          <h3>Serum Osmolality</h3>
          <p class="calc-sub">2×Na + Glucose + Urea · Normal: 275–295 mOsm/kg</p>
          <div class="calc-fields" style="grid-template-columns:1fr 1fr 1fr;">
            <div class="calc-field"><label>Na⁺</label><input id="osNa" type="number" value="140" /></div>
            <div class="calc-field"><label>Glucose</label><input id="osGlu" type="number" step="0.1" value="5.5" /></div>
            <div class="calc-field"><label>Urea</label><input id="osUrea" type="number" step="0.1" value="6.0" /></div>
          </div>
          <div class="calc-output" id="outOsm">Calculated Osmolality: 291.5 mOsm/kg</div>
        </div>

        <div class="calc-card">
          <h3>Post-Obstructive Diuresis Fluid</h3>
          <p class="calc-sub">Replace ~50% of prior hour's UO with IV 0.9% saline if >200 mL/h × ≥2h</p>
          <div class="calc-fields" style="grid-template-columns:1fr;">
            <div class="calc-field"><label>Preceding Hour Urine Output (mL/h)</label><input id="podUo" type="number" step="10" value="450" /></div>
          </div>
          <div class="calc-output" id="outPod">Give ~225 mL IV 0.9% Saline over next hour (Check UEC + Mg²⁺ BD)</div>
        </div>

        <div class="calc-card">
          <h3>Mean Arterial Pressure (MAP)</h3>
          <p class="calc-sub">DBP + ⅓(SBP − DBP) · Target ≥ 65 mmHg for organ perfusion</p>
          <div class="calc-fields">
            <div class="calc-field"><label>Systolic BP (mmHg)</label><input id="mapSbp" type="number" value="120" /></div>
            <div class="calc-field"><label>Diastolic BP (mmHg)</label><input id="mapDbp" type="number" value="80" /></div>
          </div>
          <div class="calc-output" id="outMap">MAP: 93 mmHg (Adequate perfusion)</div>
        </div>

        <div class="calc-card">
          <h3>LVEF &amp; Stroke Volume</h3>
          <p class="calc-sub">EF = (EDV − ESV) / EDV × 100% · HFrEF ≤40%, HFpEF ≥50%</p>
          <div class="calc-fields">
            <div class="calc-field"><label>EDV (mL)</label><input id="efEdv" type="number" value="150" /></div>
            <div class="calc-field"><label>ESV (mL)</label><input id="efEsv" type="number" value="90" /></div>
          </div>
          <div class="calc-output" id="outEf">SV: 60 mL · LVEF: 40% (HFrEF)</div>
        </div>

        <div class="calc-card">
          <h3>CURB-65 Pneumonia Severity</h3>
          <p class="calc-sub">Tick each present criterion (0–1 outpatient · 2 admit · ≥3 severe/ICU)</p>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;font-size:13px;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="curb-cb" /> <strong>C</strong>onfusion (new onset)</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="curb-cb" /> <strong>U</strong>rea &gt; 7 mmol/L</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="curb-cb" /> <strong>R</strong>espiratory Rate ≥ 30/min</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="curb-cb" /> <strong>B</strong>P &lt; 90 systolic OR ≤ 60 diastolic</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="curb-cb" /> Age ≥ <strong>65</strong> years</label>
          </div>
          <div class="calc-output" id="outCurb">CURB-65: 0 / 5 — Low risk (consider outpatient care)</div>
        </div>

        <div class="calc-card">
          <h3>Light's Criteria (Pleural Effusion)</h3>
          <p class="calc-sub">Exudate if Pleural/Serum Protein &gt; 0.5 OR LDH ratio &gt; 0.6</p>
          <div class="calc-fields">
            <div class="calc-field"><label>Pleural Prot (g/L)</label><input id="ltPProt" type="number" value="38" /></div>
            <div class="calc-field"><label>Serum Prot (g/L)</label><input id="ltSProt" type="number" value="68" /></div>
            <div class="calc-field"><label>Pleural LDH (U/L)</label><input id="ltPLdh" type="number" value="240" /></div>
            <div class="calc-field"><label>Serum LDH (U/L)</label><input id="ltSLdh" type="number" value="210" /></div>
          </div>
          <div class="calc-output" id="outLights">EXUDATE (Prot ratio 0.56 · LDH ratio 1.14)</div>
        </div>

        <div class="calc-card">
          <h3>LFT R-Value (Liver Injury Pattern)</h3>
          <p class="calc-sub">(ALT ÷ ULN) ÷ (ALP ÷ ULN) · ≥5 Hepatocellular · ≤2 Cholestatic</p>
          <div class="calc-fields">
            <div class="calc-field"><label>Patient ALT (U/L)</label><input id="rvAlt" type="number" value="320" /></div>
            <div class="calc-field"><label>ALT ULN (U/L)</label><input id="rvAltUln" type="number" value="40" /></div>
            <div class="calc-field"><label>Patient ALP (U/L)</label><input id="rvAlp" type="number" value="140" /></div>
            <div class="calc-field"><label>ALP ULN (U/L)</label><input id="rvAlpUln" type="number" value="110" /></div>
          </div>
          <div class="calc-output" id="outRval">R-Value: 6.3 — Hepatocellular Pattern</div>
        </div>
      </div>

      <div class="section-heading" style="margin-top:32px;"><span>Australian Normal Lab Reference Ranges</span></div>
      <div class="prose">
    `;

    AU_LABS.forEach((sec) => {
      html += `<h3>${escapeHtml(sec.group)}</h3><div class="table-wrap"><table><thead><tr><th>Test</th><th>Reference Range</th><th>Clinical Note</th></tr></thead><tbody>`;
      sec.rows.forEach((r) => {
        html += `<tr><td><strong>${escapeHtml(r[0])}</strong></td><td class="mono">${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`;
      });
      html += `</tbody></table></div>`;
    });

    html += `<p style="font-size:12px;color:var(--text-muted);">Note: Reference ranges vary slightly between Australian pathology labs—always confirm against your hospital's reported lab range.</p></div>`;
    mainEl.innerHTML = html;

    // Live Calculator Listeners
    const updateCa = () => {
      const ca = parseFloat(document.getElementById("cCa").value) || 0;
      const alb = parseFloat(document.getElementById("cAlb").value) || 40;
      const res = ca + 0.02 * (40 - alb);
      const tag = res < 2.1 ? "Hypocalcaemia" : res > 2.6 ? "Hypercalcaemia" : "Normal";
      document.getElementById("outCa").textContent = `Corrected Ca: ${res.toFixed(2)} mmol/L (${tag})`;
    };
    const updateAg = () => {
      const na = parseFloat(document.getElementById("agNa").value) || 0;
      const cl = parseFloat(document.getElementById("agCl").value) || 0;
      const hco3 = parseFloat(document.getElementById("agHco3").value) || 0;
      const ag = na - (cl + hco3);
      const tag = ag > 16 ? "High AG (HAGMA)" : ag < 8 ? "Low AG" : "Normal AG";
      document.getElementById("outAg").textContent = `Anion Gap: ${ag.toFixed(1)} mmol/L (${tag})`;
    };
    const updateOsm = () => {
      const na = parseFloat(document.getElementById("osNa").value) || 0;
      const glu = parseFloat(document.getElementById("osGlu").value) || 0;
      const urea = parseFloat(document.getElementById("osUrea").value) || 0;
      const osm = 2 * na + glu + urea;
      document.getElementById("outOsm").textContent = `Calculated Osmolality: ${osm.toFixed(1)} mOsm/kg`;
    };
    const updatePod = () => {
      const uo = parseFloat(document.getElementById("podUo").value) || 0;
      const rep = Math.round(uo * 0.5);
      document.getElementById("outPod").textContent =
        uo >= 200
          ? `Give ~${rep} mL IV 0.9% Saline over next hour (Check UEC + Mg²⁺ BD)`
          : `Output < 200 mL/h (below POD threshold — monitor routine fluid balance)`;
    };

    const updateMap = () => {
      const sbp = parseFloat(document.getElementById("mapSbp").value) || 0;
      const dbp = parseFloat(document.getElementById("mapDbp").value) || 0;
      const map = Math.round(dbp + (sbp - dbp) / 3);
      const tag = map < 65 ? "LOW — Hypoperfusion risk!" : map > 105 ? "Elevated" : "Adequate perfusion";
      document.getElementById("outMap").textContent = `MAP: ${map} mmHg (${tag})`;
    };
    const updateEf = () => {
      const edv = parseFloat(document.getElementById("efEdv").value) || 1;
      const esv = parseFloat(document.getElementById("efEsv").value) || 0;
      const sv = Math.max(0, edv - esv);
      const ef = Math.round((sv / edv) * 100);
      const cls = ef <= 40 ? "HFrEF" : ef < 50 ? "HFmrEF" : "HFpEF / Normal";
      document.getElementById("outEf").textContent = `SV: ${sv} mL · LVEF: ${ef}% (${cls})`;
    };

    const updateCurb = () => {
      const score = Array.from(document.querySelectorAll(".curb-cb")).filter((c) => c.checked).length;
      const msg =
        score <= 1
          ? "Low risk — consider outpatient care"
          : score === 2
          ? "Moderate risk — consider inpatient admission"
          : "SEVERE CAP — urgent hospital / ICU assessment!";
      document.getElementById("outCurb").textContent = `CURB-65: ${score} / 5 — ${msg}`;
    };
    const updateLights = () => {
      const pp = parseFloat(document.getElementById("ltPProt").value) || 0;
      const sp = parseFloat(document.getElementById("ltSProt").value) || 1;
      const pl = parseFloat(document.getElementById("ltPLdh").value) || 0;
      const sl = parseFloat(document.getElementById("ltSLdh").value) || 1;
      const pr = pp / sp;
      const lr = pl / sl;
      const isEx = pr > 0.5 || lr > 0.6;
      document.getElementById("outLights").textContent = `${isEx ? "EXUDATE" : "TRANSUDATE"} (Prot ratio ${pr.toFixed(2)} · LDH ratio ${lr.toFixed(2)})`;
    };

    ["cCa", "cAlb"].forEach((id) => document.getElementById(id).addEventListener("input", updateCa));
    ["agNa", "agCl", "agHco3"].forEach((id) => document.getElementById(id).addEventListener("input", updateAg));
    ["osNa", "osGlu", "osUrea"].forEach((id) => document.getElementById(id).addEventListener("input", updateOsm));
    document.getElementById("podUo").addEventListener("input", updatePod);
    ["mapSbp", "mapDbp"].forEach((id) => document.getElementById(id).addEventListener("input", updateMap));
    ["efEdv", "efEsv"].forEach((id) => document.getElementById(id).addEventListener("input", updateEf));
    const updateRval = () => {
      const alt = parseFloat(document.getElementById("rvAlt").value) || 0;
      const altU = parseFloat(document.getElementById("rvAltUln").value) || 40;
      const alp = parseFloat(document.getElementById("rvAlp").value) || 1;
      const alpU = parseFloat(document.getElementById("rvAlpUln").value) || 110;
      const r = (alt / altU) / ((alp / alpU) || 0.01);
      const pat = r >= 5 ? "Hepatocellular Pattern" : r <= 2 ? "Cholestatic Pattern" : "Mixed Pattern";
      document.getElementById("outRval").textContent = `R-Value: ${r.toFixed(1)} — ${pat}`;
    };

    document.querySelectorAll(".curb-cb").forEach((cb) => cb.addEventListener("change", updateCurb));
    ["ltPProt", "ltSProt", "ltPLdh", "ltSLdh"].forEach((id) => document.getElementById(id).addEventListener("input", updateLights));
    ["rvAlt", "rvAltUln", "rvAlp", "rvAlpUln"].forEach((id) => document.getElementById(id).addEventListener("input", updateRval));
  }

  // ---------------- Spotlight Command Palette ----------------
  let cmdItems = [];
  let cmdSelected = 0;

  function openCmdPalette() {
    cmdModal.classList.remove("hidden");
    cmdInput.value = "";
    renderCmdResults("");
    setTimeout(() => cmdInput.focus(), 10);
  }

  function closeCmdPalette() {
    cmdModal.classList.add("hidden");
  }

  function renderCmdResults(query) {
    const q = query.trim().toLowerCase();
    const groups = [];
    cmdItems = [];

    // 1. Diagnoses (with Medical Abbreviation & Synonym Matching!)
    const expandedTerms = q ? expandQueryTerms(q) : [];
    const diagMatches = ARTICLES.filter((a) => {
      if (!q) return true;
      const blob = `${a.title} ${a.oneLiner} ${(a.symptoms || []).join(" ")} ${(a.redFlags || []).join(" ")} ${(a.tags || []).join(" ")} ${a.body}`.toLowerCase();
      return q.split(/\s+/).every((t) => blob.includes(t)) || expandedTerms.every((t) => blob.includes(t));
    }).slice(0, 7);

    if (diagMatches.length) {
      groups.push({
        label: "Diagnoses & Approaches",
        items: diagMatches.map((a) => ({
          title: a.title,
          sub: a.oneLiner,
          badge: a.system,
          action: () => (window.location.hash = `#${a.systemSlug}/${a.id}`)
        }))
      });
    }

    // 2. Symptoms
    const symMatches = ALL_SYMPTOMS.filter((s) => !q || s.label.toLowerCase().includes(q)).slice(0, 4);
    if (symMatches.length && q) {
      groups.push({
        label: "Presenting Symptoms (Reverse Lookup)",
        items: symMatches.map((s) => ({
          title: s.label,
          sub: `Differentials: ${s.articles.map((a) => a.title).join(", ")}`,
          badge: `${s.articles.length} DDx`,
          action: () => (window.location.hash = `#symptoms/${s.slug}`)
        }))
      });
    }

    // 3. Quick Actions
    const actions = [
      { title: "Ward Emergencies & Red Flags Hub", sub: "All Tier-1 emergencies & do-not-miss red flags", badge: "Urgent", action: () => (window.location.hash = "#emergencies") },
      { title: "Auto-Generated Flashcards", sub: `Drill ${ARTICLES.length * 5} active-recall flip cards`, badge: "Study", action: () => (window.location.hash = "#flashcards") },
      { title: "Compare Any Two Diagnoses Side-by-Side", sub: "AKI vs CKD · Crohn vs UC · ACS vs Dissection · Asthma vs COPD", badge: "Compare", action: () => (window.location.hash = "#compare") },
      { title: "Interactive Knowledge Graph", sub: "Visualise how all 48 diagnoses connect across organ systems", badge: "Graph", action: () => (window.location.hash = "#graph") },
      { title: "Start Random Case Quiz", sub: `Practice ${VIGNETTES.length} self-test clinical vignettes`, badge: "Quiz", action: () => (window.location.hash = "#quiz") },
      { title: "OSCE History & Exam Checklists", sub: "Interactive Deakin CP history & abdominal exam checklists", badge: "OSCE", action: () => (window.location.hash = "#osce") },
      { title: "High-Yield Drug & Prescribing Traps", sub: "Triple Whammy, ARNI washout, pregnancy & emergency traps", badge: "Drugs", action: () => (window.location.hash = "#pharmacology") },
      { title: "Triads, Pentads & Memory Tricks", sub: "28 classic clinical triads (Charcot, Virchow, Beck, SAD, FROM JANE, CRAB) with recall quiz", badge: "Memory", action: () => (window.location.hash = "#mnemonics") },
      { title: "Open Australian Normal Lab Ranges & Calculators", sub: "UEC, VBG, Corrected Ca, Anion Gap, CURB-65, Light's, R-Value", badge: "Toolkit", action: () => (window.location.hash = "#toolkit") },
      { title: "New Diagnosis Markdown Builder", sub: "Create a Year 2–4 Markdown page with zero YAML syntax hassle", badge: "Create", action: () => (window.location.hash = "#builder") },
      { title: "Browse Symptoms → Differentials", sub: "Filter diagnoses by presenting complaint", badge: "Lookup", action: () => (window.location.hash = "#symptoms") },
      { title: "Switch to High-Yield Scan Mode", sub: "Spotlight clinical buzzwords & cutoffs", badge: "Mode", action: () => { setMode("highyield"); renderRoute(); } },
      { title: "Switch to Study Mode", sub: "Hide Pathophysiology, Investigations & Management", badge: "Mode", action: () => { setMode("study"); renderRoute(); } }
    ].filter((act) => !q || `${act.title} ${act.sub}`.toLowerCase().includes(q));

    if (actions.length) {
      groups.push({ label: "Quick Actions", items: actions.slice(0, q ? 3 : 4) });
    }

    if (!groups.length) {
      cmdResults.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13.5px;">No matches for "${escapeHtml(query)}"</div>`;
      return;
    }

    let html = "";
    groups.forEach((g) => {
      html += `<div class="cmd-group-label">${escapeHtml(g.label)}</div>`;
      g.items.forEach((item) => {
        const idx = cmdItems.length;
        cmdItems.push(item);
        html += `
          <button class="cmd-item ${idx === 0 ? "selected" : ""}" data-cmd-idx="${idx}">
            <div class="cmd-item-top">
              <span>${escapeHtml(item.title)}</span>
              <span class="badge badge-live">${escapeHtml(item.badge)}</span>
            </div>
            <div class="cmd-item-sub">${escapeHtml(item.sub)}</div>
          </button>
        `;
      });
    });

    cmdSelected = 0;
    cmdResults.innerHTML = html;
    cmdResults.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-cmd-idx"), 10);
        if (cmdItems[idx]) {
          closeCmdPalette();
          cmdItems[idx].action();
        }
      });
    });
  }

  function updateCmdSelection(nextIdx) {
    if (!cmdItems.length) return;
    cmdSelected = (nextIdx + cmdItems.length) % cmdItems.length;
    cmdResults.querySelectorAll(".cmd-item").forEach((el, i) => {
      el.classList.toggle("selected", i === cmdSelected);
      if (i === cmdSelected) el.scrollIntoView({ block: "nearest" });
    });
  }

  cmdTrigger.addEventListener("click", openCmdPalette);
  mobileSearchTab.addEventListener("click", openCmdPalette);
  cmdBackdrop.addEventListener("click", closeCmdPalette);
  cmdClose.addEventListener("click", closeCmdPalette);
  cmdInput.addEventListener("input", (e) => renderCmdResults(e.target.value));

  document.addEventListener("keydown", (e) => {
    const isModalOpen = !cmdModal.classList.contains("hidden");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      isModalOpen ? closeCmdPalette() : openCmdPalette();
    } else if (e.key === "/" && !isModalOpen && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault();
      openCmdPalette();
    } else if (isModalOpen) {
      if (e.key === "Escape") closeCmdPalette();
      else if (e.key === "ArrowDown") { e.preventDefault(); updateCmdSelection(cmdSelected + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); updateCmdSelection(cmdSelected - 1); }
      else if (e.key === "Enter" && cmdItems[cmdSelected]) {
        e.preventDefault();
        const act = cmdItems[cmdSelected].action;
        closeCmdPalette();
        act();
      }
    } else if (e.key === " " && getHash() === "flashcards" && !isModalOpen && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault();
      fcFlipped = !fcFlipped;
      renderFlashcards();
    } else if (e.key === "Escape") {
      closeSidebar();
    }
  });

  // ---------------- View 7: Auto-Generated Flashcards (~240 Cards!) ----------------
  function initFlashcardPool() {
    const cards = [];
    ARTICLES.forEach((a) => {
      if (fcSystemFilter !== "all" && a.systemSlug !== fcSystemFilter) return;
      if (fcTierFilter === "due" && !isDueToday(a.id)) return;
      if (fcTierFilter === "review" && masteryMap[a.id] !== "review") return;
      if (["1", "2", "3"].includes(fcTierFilter) && String(a.tier || 2) !== fcTierFilter) return;

      if (a.snapshotClassic) cards.push({ a, kind: "Classic Presentation", q: `What is the classic presentation / buzzwords of ${a.title}?`, ans: a.snapshotClassic });
      if (a.snapshotFirstLine) cards.push({ a, kind: "First-Line Workup", q: `What are the first-line investigations for ${a.title}?`, ans: a.snapshotFirstLine });
      if (a.snapshotGoldStandard) cards.push({ a, kind: "Gold Standard", q: `What is the gold-standard / confirmatory test for ${a.title}?`, ans: a.snapshotGoldStandard });
      if (a.snapshotManagement) cards.push({ a, kind: "Cornerstone Management", q: `What is the cornerstone management for ${a.title}?`, ans: a.snapshotManagement });
      if (a.redFlags && a.redFlags.length) {
        cards.push({ a, kind: "Red Flags — Do Not Miss", q: `Name the critical red flags NOT to miss in ${a.title}:`, ans: a.redFlags.join(" • ") });
      }
    });
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    fcPool = cards;
    fcPos = 0;
    fcFlipped = false;
  }

  function renderFlashcards() {
    tocRail.classList.add("hidden");
    if (!fcPool.length) initFlashcardPool();
    const card = fcPool[fcPos];

    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Auto Flashcards</span></nav>
      <div class="dash-header" style="margin-bottom:14px;">
        <div>
          <h1>Active-Recall Flashcards</h1>
          <p>Auto-generated from every page's Ward Snapshot &amp; Red Flags · Card ${fcPool.length ? fcPos + 1 : 0} of ${fcPool.length}</p>
        </div>
        <div class="dash-actions">
          <button class="btn" id="fcShuffleBtn">Shuffle Deck</button>
          <button class="btn btn-primary" id="fcNextBtn">Next Card →</button>
        </div>
      </div>

      <div class="filter-bar">
        <button class="filter-pill ${fcSystemFilter === "all" ? "active" : ""}" data-fcsys="all">All Systems</button>
        ${SYSTEMS.map((s) => `<button class="filter-pill ${fcSystemFilter === s.slug ? "active" : ""}" data-fcsys="${s.slug}">${escapeHtml(s.short || s.name)}</button>`).join("")}
      </div>
      <div class="filter-bar">
        <button class="filter-pill ${fcTierFilter === "all" ? "active" : ""}" data-fctier="all">All Priorities</button>
        <button class="filter-pill ${fcTierFilter === "due" ? "active" : ""}" data-fctier="due">⏰ Due Today (${getDueArticles().length})</button>
        <button class="filter-pill ${fcTierFilter === "1" ? "active" : ""}" data-fctier="1">Tier 1 Ward Only</button>
        <button class="filter-pill ${fcTierFilter === "2" ? "active" : ""}" data-fctier="2">Tier 2 Core</button>
        <button class="filter-pill ${fcTierFilter === "review" ? "active" : ""}" data-fctier="review">🔴 Marked Needs Review</button>
      </div>
    `;

    if (!card) {
      html += `<div class="symptoms-strip"><p style="margin:0;color:var(--text-muted);">No flashcards match this filter (try selecting All Priorities or mark some pages as 🔴 Review).</p></div>`;
    } else {
      html += `
        <div class="flashcard-stage" id="fcStage" title="Click anywhere on card to flip">
          <div class="fc-top-meta">
            <div class="pill-row">
              <span class="badge badge-live">${escapeHtml(card.a.system)}</span>
              ${getTierBadge(card.a.tier)}
              <span class="badge badge-muted">${escapeHtml(card.kind)}</span>
            </div>
            <span style="font-size:12px;color:var(--text-muted);">Click card or press Space to flip</span>
          </div>
          <div class="fc-question">${escapeHtml(card.q)}</div>
          ${
            fcFlipped
              ? `<div class="fc-answer-box"><strong>Answer:</strong> ${escapeHtml(card.ans)}</div>`
              : `<div style="font-size:13px;color:var(--accent-text);font-weight:600;">Tap to reveal answer ▾</div>`
          }
        </div>
        <div class="fc-controls">
          <div class="pill-row">
            <span style="font-size:12px;color:var(--text-muted);margin-right:4px;">Rate diagnosis:</span>
            <button class="filter-pill" data-fcrate="review">🔴 Needs Review</button>
            <button class="filter-pill" data-fcrate="shaky">🟡 Shaky</button>
            <button class="filter-pill" data-fcrate="ready">🟢 Ward Ready</button>
          </div>
          <a href="#${card.a.systemSlug}/${card.a.id}" class="btn" style="height:32px;font-size:12.5px;">Open ${escapeHtml(card.a.title)} →</a>
        </div>
      `;
    }

    mainEl.innerHTML = html;

    document.getElementById("fcShuffleBtn").addEventListener("click", () => { initFlashcardPool(); renderFlashcards(); });
    document.getElementById("fcNextBtn").addEventListener("click", () => {
      if (fcPool.length) { fcPos = (fcPos + 1) % fcPool.length; fcFlipped = false; renderFlashcards(); }
    });
    const stage = document.getElementById("fcStage");
    if (stage) stage.addEventListener("click", () => { fcFlipped = !fcFlipped; renderFlashcards(); });

    mainEl.querySelectorAll("[data-fcsys]").forEach((b) => {
      b.addEventListener("click", () => { fcSystemFilter = b.getAttribute("data-fcsys"); initFlashcardPool(); renderFlashcards(); });
    });
    mainEl.querySelectorAll("[data-fctier]").forEach((b) => {
      b.addEventListener("click", () => { fcTierFilter = b.getAttribute("data-fctier"); initFlashcardPool(); renderFlashcards(); });
    });
    mainEl.querySelectorAll("[data-fcrate]").forEach((b) => {
      b.addEventListener("click", () => {
        if (!card) return;
        setMastery(card.a.id, b.getAttribute("data-fcrate"));
        fcPos = (fcPos + 1) % fcPool.length;
        fcFlipped = false;
        renderFlashcards();
      });
    });
  }

  // ---------------- View 8: Global Ward Emergencies & Red Flags Hub ----------------
  function renderEmergencies() {
    tocRail.classList.add("hidden");
    let emergSys = "all";
    let emergQuery = "";

    const draw = () => {
      const ql = emergQuery.trim().toLowerCase();
      const list = ARTICLES.filter((a) => {
        if (emergSys !== "all" && a.systemSlug !== emergSys) return false;
        if (!ql) return true;
        return `${a.title} ${a.system} ${(a.redFlags || []).join(" ")}`.toLowerCase().includes(ql);
      }).sort((a, b) => (a.tier || 2) - (b.tier || 2));

      document.getElementById("emergList").innerHTML = list
        .map(
          (a) => `
            <div class="emerg-card">
              <div class="emerg-card-head">
                <a href="#${a.systemSlug}/${a.id}">${escapeHtml(a.title)}</a>
                <div class="pill-row">
                  ${getTierBadge(a.tier)}
                  <span class="badge badge-live">${escapeHtml(a.system)}</span>
                </div>
              </div>
              <ul>${(a.redFlags || []).map((rf) => `<li>${formatInline(rf)}</li>`).join("")}</ul>
            </div>
          `
        )
        .join("");
    };

    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Ward Emergencies &amp; Red Flags</span></nav>
      <div class="article-header">
        <h1>Ward Emergencies &amp; Red Flags</h1>
        <p class="article-oneliner">Every critical "do-not-miss" red flag aggregated across all ${ARTICLES.length} clinical pages — Tier-1 emergencies sorted to the top.</p>
      </div>
      <div style="margin-bottom:12px;">
        <input id="emergSearch" type="search" placeholder="Search red flags (e.g. dissection, hyperkalaemia, sepsis, anaphylaxis, spinal cord)…"
          style="width:100%;height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:14px;outline:none;" />
      </div>
      <div class="filter-bar" id="emergSysBar">
        <button class="filter-pill active" data-esys="all">All Systems</button>
        ${SYSTEMS.map((s) => `<button class="filter-pill" data-esys="${s.slug}">${escapeHtml(s.short || s.name)}</button>`).join("")}
      </div>
      <div id="emergList"></div>
    `;

    draw();
    document.getElementById("emergSearch").addEventListener("input", (e) => { emergQuery = e.target.value; draw(); });
    document.querySelectorAll("[data-esys]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emergSys = btn.getAttribute("data-esys");
        document.querySelectorAll("[data-esys]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });
  }

  // ---------------- View 9: OSCE & Clinical Skills Checklists ----------------
  function renderOsce() {
    tocRail.classList.add("hidden");
    const items = MODULES.osceChecklists || [];

    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>OSCE &amp; Clinical Skills</span></nav>
      <div class="dash-header" style="margin-bottom:18px;">
        <div>
          <h1>OSCE History &amp; Exam Checklists</h1>
          <p>Interactive bedside checklists distilled from your Deakin Clinical Practice (CP) tutorials — tick off each step as you practise.</p>
        </div>
        <button class="btn" id="resetOsceBtn">Reset All Ticks</button>
      </div>
    `;

    items.forEach((chk) => {
      html += `
        <div class="osce-card">
          <div class="article-card-top" style="margin-bottom:6px;">
            <h2 style="margin:0;font-size:18px;border:none;padding:0;">${escapeHtml(chk.title)}</h2>
            <div class="pill-row">
              <span class="badge badge-live">${escapeHtml(chk.system)}</span>
              <span class="badge badge-muted">${escapeHtml(chk.badge)}</span>
            </div>
          </div>
          <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">${escapeHtml(chk.summary)}</p>
          ${chk.sections
            .map(
              (sec) => `
                <h3 style="margin:14px 0 6px;font-size:13.5px;color:var(--accent-text);text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(sec.heading)}</h3>
                <div>
                  ${sec.items
                    .map(
                      (it) =>
                        `<label class="osce-item"><input type="checkbox" class="osce-cb" /><span>${escapeHtml(it)}</span></label>`
                    )
                    .join("")}
                </div>
              `
            )
            .join("")}
        </div>
      `;
    });

    mainEl.innerHTML = html;
    mainEl.querySelectorAll(".osce-cb").forEach((cb) => {
      cb.addEventListener("change", () => cb.closest(".osce-item").classList.toggle("done", cb.checked));
    });
    document.getElementById("resetOsceBtn").addEventListener("click", () => {
      mainEl.querySelectorAll(".osce-cb").forEach((cb) => {
        cb.checked = false;
        cb.closest(".osce-item").classList.remove("done");
      });
    });
  }

  // ---------------- View 10b: Triads, Pentads & Memory Tricks Hub ----------------
  let mnemSystemFilter = "all";
  let mnemTypeFilter = "all";
  let mnemQuizMode = "show"; // show | hide-disease | hide-criteria

  function renderMnemonics() {
    tocRail.classList.add("hidden");
    const allItems = MODULES.triadsAndMnemonics || [];
    const filtered = allItems.filter((t) => {
      const sysOk = mnemSystemFilter === "all" || t.systemSlug === mnemSystemFilter;
      const typeOk = mnemTypeFilter === "all" || t.type === mnemTypeFilter;
      return sysOk && typeOk;
    });

    let html = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Triads &amp; Memory Tricks</span></nav>
      <div class="article-header">
        <h1>Triads, Pentads &amp; Memory Tricks</h1>
        <p class="article-oneliner">High-yield visual triads, classic pentads, and symptom mnemonics across every Year 1 system — switch on Recall Mode to test yourself!</p>
      </div>

      <div class="filter-bar" style="margin-bottom:10px;">
        <button class="filter-pill ${mnemTypeFilter === "all" ? "active" : ""}" data-mtype="all">All (${allItems.length})</button>
        <button class="filter-pill ${mnemTypeFilter === "Triad" ? "active" : ""}" data-mtype="Triad">Triads &amp; Pentads (${allItems.filter((x) => x.type === "Triad").length})</button>
        <button class="filter-pill ${mnemTypeFilter === "Mnemonic" ? "active" : ""}" data-mtype="Mnemonic">Mnemonics &amp; Acronyms (${allItems.filter((x) => x.type === "Mnemonic").length})</button>
      </div>

      <div class="filter-bar" style="margin-bottom:14px;">
        <button class="filter-pill ${mnemSystemFilter === "all" ? "active" : ""}" data-msys="all">All Systems</button>
        ${SYSTEMS.map((s) => `<button class="filter-pill ${mnemSystemFilter === s.slug ? "active" : ""}" data-msys="${s.slug}">${escapeHtml(s.short)}</button>`).join("")}
      </div>

      <div class="filter-bar" style="margin-bottom:18px;">
        <span style="font-size:12px;font-weight:700;color:var(--text-muted);align-self:center;margin-right:4px;">Active Recall:</span>
        <button class="filter-pill ${mnemQuizMode === "show" ? "active" : ""}" data-mquiz="show">Show All</button>
        <button class="filter-pill ${mnemQuizMode === "hide-disease" ? "active" : ""}" data-mquiz="hide-disease">Quiz: Hide Disease</button>
        <button class="filter-pill ${mnemQuizMode === "hide-criteria" ? "active" : ""}" data-mquiz="hide-criteria">Quiz: Hide Triad / Symptoms</button>
      </div>

      <div class="triad-grid">
    `;

    filtered.forEach((t) => {
      const hideDis = mnemQuizMode === "hide-disease";
      const hideCrit = mnemQuizMode === "hide-criteria";
      html += `
        <div class="triad-card" data-tid="${escapeHtml(t.id)}">
          <div class="triad-card-top">
            <span class="badge badge-mnemonic">${escapeHtml(t.type)}</span>
            <span class="badge badge-muted">${escapeHtml(t.system)}</span>
          </div>
          <h3 class="triad-title ${hideDis ? "triad-masked" : ""}" data-mask-label="Tap to reveal disease &amp; triad name">
            ${escapeHtml(t.name)}
            <span class="triad-disease-sub">→ ${escapeHtml(t.disease)}</span>
          </h3>
          <div class="triad-mnemonic-banner ${hideCrit ? "triad-masked" : ""}" data-mask-label="Tap to reveal mnemonic">
            ${escapeHtml(t.mnemonic)}
          </div>
          <div class="triad-nodes ${hideCrit ? "triad-masked" : ""}" data-mask-label="Tap to reveal symptoms / criteria">
            ${t.items.map((it, idx) => `<div class="triad-node-pill"><span class="triad-num">${idx + 1}</span><span>${escapeHtml(it)}</span></div>`).join("")}
          </div>
          <p class="triad-pearl">${escapeHtml(t.pearl)}</p>
          <div class="triad-card-footer">
            <a href="#${t.linkSys}/${t.linkId}" class="triad-link">Open full clinical page →</a>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    mainEl.innerHTML = html;

    mainEl.querySelectorAll("[data-mtype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mnemTypeFilter = btn.getAttribute("data-mtype");
        renderMnemonics();
      });
    });
    mainEl.querySelectorAll("[data-msys]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mnemSystemFilter = btn.getAttribute("data-msys");
        renderMnemonics();
      });
    });
    mainEl.querySelectorAll("[data-mquiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mnemQuizMode = btn.getAttribute("data-mquiz");
        renderMnemonics();
      });
    });
    mainEl.querySelectorAll(".triad-masked").forEach((el) => {
      el.addEventListener("click", () => el.classList.remove("triad-masked"));
    });
  }

  // ---------------- View 10: High-Yield Pharmacology & Prescribing Traps ----------------
  function renderPharmacology() {
    tocRail.classList.add("hidden");
    const traps = MODULES.pharmacologyTraps || [];
    const cats = ["All", ...Array.from(new Set(traps.map((t) => t.category)))];
    let activeCat = "All";
    let q = "";

    const draw = () => {
      const ql = q.trim().toLowerCase();
      const list = traps.filter((t) => {
        if (activeCat !== "All" && t.category !== activeCat) return false;
        if (!ql) return true;
        return `${t.title} ${t.category} ${t.mechanism} ${t.action}`.toLowerCase().includes(ql);
      });

      document.getElementById("pharmList").innerHTML = list
        .map(
          (t) => `
            <div class="emerg-card" style="border-left-color:${t.severity === "Critical" ? "var(--danger)" : "var(--amber)"}">
              <div class="emerg-card-head">
                <a href="#${t.linkSys}/${t.linkId}">${escapeHtml(t.title)}</a>
                <div class="pill-row">
                  <span class="badge ${t.severity === "Critical" ? "badge-acute" : "badge-tier2"}">${escapeHtml(t.severity)}</span>
                  <span class="badge badge-muted">${escapeHtml(t.category)}</span>
                </div>
              </div>
              <p style="margin:0 0 6px;font-size:13.5px;color:var(--text-secondary);"><strong>Mechanism:</strong> ${escapeHtml(t.mechanism)}</p>
              <p style="margin:0;font-size:13.5px;color:var(--text);"><strong>Clinical Action:</strong> ${escapeHtml(t.action)}</p>
            </div>
          `
        )
        .join("");
    };

    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Pharmacology &amp; Prescribing Traps</span></nav>
      <div class="article-header">
        <h1>High-Yield Drug &amp; Prescribing Traps</h1>
        <p class="article-oneliner">Dangerous drug combinations, contraindications, and emergency prescribing rules across all systems.</p>
      </div>
      <div style="margin-bottom:12px;">
        <input id="pharmSearch" type="search" placeholder="Search drug or trap (e.g. NSAID, ARNI, verapamil, warfarin, pregnancy, adrenaline)…"
          style="width:100%;height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-size:14px;outline:none;" />
      </div>
      <div class="filter-bar">
        ${cats.map((c) => `<button class="filter-pill ${c === "All" ? "active" : ""}" data-pcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}
      </div>
      <div id="pharmList"></div>
    `;

    draw();
    document.getElementById("pharmSearch").addEventListener("input", (e) => { q = e.target.value; draw(); });
    document.querySelectorAll("[data-pcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-pcat");
        document.querySelectorAll("[data-pcat]").forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    });
  }

  // ---------------- View 11: 1-Click New Diagnosis Markdown Builder (Year 2–4 Ready!) ----------------
  function renderBuilder() {
    tocRail.classList.add("hidden");
    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>New Diagnosis Builder</span></nav>
      <div class="article-header">
        <h1>New Diagnosis Markdown Builder</h1>
        <p class="article-oneliner">Create a perfectly formatted Year 2–4 Med-Wiki &amp; Obsidian Markdown page without memorizing YAML syntax.</p>
      </div>

      <div class="builder-grid">
        <div class="builder-field"><label>Diagnosis Title</label><input id="bTitle" placeholder="e.g. Diabetic Ketoacidosis (DKA)" /></div>
        <div class="builder-field">
          <label>Organ System (Years 1–4)</label>
          <select id="bSys">
            ${ALL_SYSTEMS_META.map((s) => `<option value="${s.slug}|${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join("")}
          </select>
        </div>
        <div class="builder-field">
          <label>Priority Tier</label>
          <select id="bTier">
            <option value="1">Tier 1 — Ward Emergency / Must-Know</option>
            <option value="2" selected>Tier 2 — Core Clinical Rotation</option>
            <option value="3">Tier 3 — Preclinical / Specialty Foundation</option>
          </select>
        </div>
        <div class="builder-field">
          <label>Year Level</label>
          <select id="bYear">
            <option>Year 1</option><option selected>Year 2</option><option>Year 3</option><option>Year 4</option><option>Intern</option>
          </select>
        </div>
        <div class="builder-field full"><label>One-Liner Summary</label><input id="bOne" placeholder="Concise 1-sentence ward summary…" /></div>
        <div class="builder-field"><label>Classic Presentation</label><input id="bClassic" placeholder="Key symptoms & buzzwords" /></div>
        <div class="builder-field"><label>First-Line Workup</label><input id="bFirst" placeholder="Bedside & blood tests" /></div>
        <div class="builder-field"><label>Gold Standard / Confirm</label><input id="bGold" placeholder="Confirmatory test" /></div>
        <div class="builder-field"><label>Cornerstone Management</label><input id="bTx" placeholder="Immediate & long-term treatment" /></div>
        <div class="builder-field full"><label>Red Flags (one per line)</label><textarea id="bRf" rows="3" placeholder="Red flag 1&#10;Red flag 2"></textarea></div>
        <div class="builder-field full"><label>Presenting Symptoms (comma-separated)</label><input id="bSym" placeholder="Polyuria, Polydipsia, Abdominal pain, Kussmaul breathing" /></div>
      </div>

      <div class="dash-actions" style="margin-bottom:12px;">
        <button class="btn btn-primary" id="bCopyBtn">Copy Markdown</button>
        <button class="btn" id="bDlBtn">Download .md File</button>
        <span id="bStatus" style="font-size:12.5px;color:var(--accent-text);align-self:center;"></span>
      </div>
      <textarea id="bOut" class="builder-output" readonly></textarea>
    `;

    const buildMd = () => {
      const title = document.getElementById("bTitle").value.trim() || "New Diagnosis";
      const id = slugify(title) || "new-diagnosis";
      const [sysSlug, sysName] = document.getElementById("bSys").value.split("|");
      const tier = document.getElementById("bTier").value;
      const year = document.getElementById("bYear").value;
      const one = document.getElementById("bOne").value.trim() || "Concise clinical summary.";
      const classic = document.getElementById("bClassic").value.trim() || "Classic presentation";
      const first = document.getElementById("bFirst").value.trim() || "First-line tests";
      const gold = document.getElementById("bGold").value.trim() || "Gold-standard confirmation";
      const tx = document.getElementById("bTx").value.trim() || "Cornerstone management";
      const rfs = (document.getElementById("bRf").value.trim() || "Key red flag 1").split(/\r?\n/).filter(Boolean);
      const syms = (document.getElementById("bSym").value.trim() || "Symptom 1, Symptom 2").split(",").map((s) => s.trim()).filter(Boolean);

      const md = `---
id: ${id}
title: ${title}
system: ${sysName}
systemSlug: ${sysSlug}
category: Diagnosis
acuity: Acute / Chronic
tier: ${tier}
oneLiner: ${one}
snapshotClassic: ${classic}
snapshotFirstLine: ${first}
snapshotGoldStandard: ${gold}
snapshotManagement: ${tx}
symptoms:
${syms.map((s) => `  - ${s}`).join("\n")}
redFlags:
${rfs.map((r) => `  - ${r}`).join("\n")}
tags:
  - ${sysSlug}
sources:
  - ${year} Clinical Notes
year: ${year}
---

## Overview & Clinical Algorithm

\`\`\`flowchart
STEP: 1. Initial Assessment — ${first}
BRANCH: Unstable / Red Flags → Urgent resuscitation | Stable → ${gold}
ALERT: ${rfs[0] || "Do not miss critical red flag!"}
\`\`\`

---

## Investigations & Labs

- **First-line:** ${first}
- **Gold standard:** ${gold}

---

## Management & Treatment

- **Cornerstone:** ${tx}

---

## Pathophysiology & Differentials

- Key mechanism and \`[[Related Diagnosis]]\` links.

---

## Clinical Vignettes & Self-Test

:::case Case 1: ${title} Practice Case
**Vignette:** Add clinical vignette here…

**Questions:**
1. What is the diagnosis and immediate management?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. ${title} — ${tx}.

</details>
:::
`;
      document.getElementById("bOut").value = md;
      return { id, sysSlug, md };
    };

    ["bTitle", "bSys", "bTier", "bYear", "bOne", "bClassic", "bFirst", "bGold", "bTx", "bRf", "bSym"].forEach((elId) => {
      document.getElementById(elId).addEventListener("input", buildMd);
      document.getElementById(elId).addEventListener("change", buildMd);
    });
    buildMd();

    document.getElementById("bCopyBtn").addEventListener("click", () => {
      const { md } = buildMd();
      if (navigator.clipboard) navigator.clipboard.writeText(md);
      document.getElementById("bStatus").textContent = "Copied Markdown to clipboard ✓";
    });
    document.getElementById("bDlBtn").addEventListener("click", () => {
      const { id, sysSlug, md } = buildMd();
      const blob = new Blob([md], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${id}.md`;
      a.click();
      URL.revokeObjectURL(url);
      document.getElementById("bStatus").textContent = `Downloaded ${id}.md — drop into content/${sysSlug}/ and run build.ps1!`;
    });
  }

  // ---------------- View 12: Side-by-Side Compare Two Diagnoses ----------------
  function renderCompare() {
    tocRail.classList.add("hidden");
    const left = articleById.get(compareLeftId) || ARTICLES[0];
    const right = articleById.get(compareRightId) || ARTICLES[1] || ARTICLES[0];

    const presets = [
      ["AKI vs CKD", "acute-kidney-injury", "chronic-kidney-disease"],
      ["ACS vs Aortic Dissection", "acute-coronary-syndrome", "aortic-aneurysm-and-dissection"],
      ["Heart Failure vs Pulm HTN", "chronic-heart-failure", "pulmonary-hypertension"],
      ["Asthma/COPD vs Pneumonia", "asthma-and-copd", "pneumonia"],
      ["LFTs vs Cirrhosis", "abnormal-lfts-and-jaundice", "cirrhosis-and-portal-hypertension"],
      ["IBD vs Coeliac", "inflammatory-bowel-disease", "diarrhoea-malabsorption-and-coeliac"]
    ];

    const optionsHtml = (selectedId) =>
      ARTICLES.map(
        (a) =>
          `<option value="${a.id}" ${a.id === selectedId ? "selected" : ""}>[${escapeHtml(a.system)}] ${escapeHtml(a.title)}</option>`
      ).join("");

    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Compare Diagnoses</span></nav>
      <div class="article-header">
        <h1>Compare Two Diagnoses Side-by-Side</h1>
        <p class="article-oneliner">Distinguish high-yield look-alikes across presentation, workup, gold standard, management, and red flags.</p>
      </div>

      <div class="filter-bar">
        <span style="font-size:12px;font-weight:700;color:var(--text-muted);">Quick Compare:</span>
        ${presets
          .map(
            (p) =>
              `<button class="filter-pill" data-cpreset="${p[1]}|${p[2]}">${escapeHtml(p[0])}</button>`
          )
          .join("")}
      </div>

      <div class="compare-pickers">
        <select id="cmpLeft">${optionsHtml(left.id)}</select>
        <div class="compare-vs">VS</div>
        <select id="cmpRight">${optionsHtml(right.id)}</select>
      </div>

      <div class="table-wrap" style="border:1px solid var(--border);border-radius:var(--radius);overflow-x:auto;">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th><a href="#${left.systemSlug}/${left.id}" style="color:var(--accent-text);text-decoration:none;">${escapeHtml(left.title)} →</a></th>
              <th><a href="#${right.systemSlug}/${right.id}" style="color:var(--accent-text);text-decoration:none;">${escapeHtml(right.title)} →</a></th>
            </tr>
          </thead>
          <tbody>
            <tr><td>System &amp; Priority</td><td>${getTierBadge(left.tier)} <span class="badge badge-live">${escapeHtml(left.system)}</span></td><td>${getTierBadge(right.tier)} <span class="badge badge-live">${escapeHtml(right.system)}</span></td></tr>
            <tr><td>One-Liner</td><td>${escapeHtml(left.oneLiner)}</td><td>${escapeHtml(right.oneLiner)}</td></tr>
            <tr><td>Classic Presentation</td><td>${escapeHtml(left.snapshotClassic)}</td><td>${escapeHtml(right.snapshotClassic)}</td></tr>
            <tr><td>First-Line Workup</td><td>${escapeHtml(left.snapshotFirstLine)}</td><td>${escapeHtml(right.snapshotFirstLine)}</td></tr>
            <tr><td>Gold Standard</td><td>${escapeHtml(left.snapshotGoldStandard)}</td><td>${escapeHtml(right.snapshotGoldStandard)}</td></tr>
            <tr><td>Cornerstone Management</td><td>${escapeHtml(left.snapshotManagement)}</td><td>${escapeHtml(right.snapshotManagement)}</td></tr>
            <tr><td>Key Symptoms</td><td><div class="pill-row">${(left.symptoms || []).map((s) => `<span class="symptom-pill">${escapeHtml(s)}</span>`).join("")}</div></td><td><div class="pill-row">${(right.symptoms || []).map((s) => `<span class="symptom-pill">${escapeHtml(s)}</span>`).join("")}</div></td></tr>
            <tr><td style="color:var(--danger);">Red Flags</td><td><ul style="margin:0;padding-left:16px;color:var(--danger-text);">${(left.redFlags || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul></td><td><ul style="margin:0;padding-left:16px;color:var(--danger-text);">${(right.redFlags || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul></td></tr>
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("cmpLeft").addEventListener("change", (e) => { compareLeftId = e.target.value; renderCompare(); });
    document.getElementById("cmpRight").addEventListener("change", (e) => { compareRightId = e.target.value; renderCompare(); });
    mainEl.querySelectorAll("[data-cpreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [l, r] = btn.getAttribute("data-cpreset").split("|");
        if (articleById.has(l) && articleById.has(r)) {
          compareLeftId = l;
          compareRightId = r;
          renderCompare();
        }
      });
    });
  }

  // ---------------- View 13: Obsidian-Style Interactive Knowledge Graph ----------------
  function renderGraph() {
    tocRail.classList.add("hidden");
    const W = 820;
    const H = 540;
    const cx = W / 2;
    const cy = H / 2;

    const sysColorMap = {};
    SYSTEMS.forEach((s) => (sysColorMap[s.slug] = s.color || "#0d9488"));

    // Arrange organ systems in a balanced radial cluster layout
    const nodes = [];
    const nodePos = new Map();
    const activeSys = SYSTEMS.filter((s) => ARTICLES.some((a) => a.systemSlug === s.slug));

    activeSys.forEach((sys, sIdx) => {
      const sysArts = ARTICLES.filter((a) => a.systemSlug === sys.slug);
      const clusterAngle = (sIdx / activeSys.length) * Math.PI * 2 - Math.PI / 2;
      const clusterDist = 172;
      const ccx = cx + Math.cos(clusterAngle) * clusterDist;
      const ccy = cy + Math.sin(clusterAngle) * clusterDist;

      sysArts.forEach((a, i) => {
        const subAngle = (i / Math.max(1, sysArts.length)) * Math.PI * 2 + clusterAngle;
        const subR = sysArts.length <= 6 ? 68 : 82;
        const x = Math.max(55, Math.min(W - 55, ccx + Math.cos(subAngle) * subR));
        const y = Math.max(36, Math.min(H - 36, ccy + Math.sin(subAngle) * subR));
        const node = { a, x, y, color: sysColorMap[a.systemSlug] || "#0d9488" };
        nodes.push(node);
        nodePos.set(a.id, node);
      });
    });

    // Build edges from backlinks
    const edges = [];
    const adj = new Map();
    nodes.forEach((n) => adj.set(n.a.id, new Set([n.a.id])));
    ARTICLES.forEach((a) => {
      (a.backlinks || []).forEach((srcId) => {
        if (nodePos.has(a.id) && nodePos.has(srcId)) {
          edges.push({ from: srcId, to: a.id });
          adj.get(a.id).add(srcId);
          adj.get(srcId).add(a.id);
        }
      });
    });

    const shortLabel = (t) => (t.length > 22 ? t.slice(0, 20) + "…" : t);

    mainEl.innerHTML = `
      <nav class="breadcrumb"><a href="#home">Dashboard</a> <span>/</span> <span>Knowledge Graph</span></nav>
      <div class="article-header">
        <h1>Clinical Knowledge Graph</h1>
        <p class="article-oneliner">${nodes.length} diagnoses &amp; ${edges.length} cross-system clinical links — hover any node to highlight its connections, click to open.</p>
      </div>

      <div class="graph-wrap">
        <svg class="graph-svg" viewBox="0 0 ${W} ${H}" id="kgSvg">
          <g id="kgEdges">
            ${edges
              .map((e, i) => {
                const p1 = nodePos.get(e.from);
                const p2 = nodePos.get(e.to);
                return `<line class="graph-edge" data-from="${e.from}" data-to="${e.to}" x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" />`;
              })
              .join("")}
          </g>
          <g id="kgNodes">
            ${nodes
              .map((n) => {
                const deg = (adj.get(n.a.id)?.size || 1) - 1;
                const r = Math.min(13, 6.5 + deg * 0.9);
                return `
                  <g class="graph-node" data-nid="${n.a.id}" data-href="#${n.a.systemSlug}/${n.a.id}">
                    <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${n.color}" stroke="var(--surface)" stroke-width="1.8" />
                    <text class="graph-label" x="${n.x.toFixed(1)}" y="${(n.y + r + 11).toFixed(1)}" text-anchor="middle">${escapeHtml(shortLabel(n.a.title))}</text>
                  </g>
                `;
              })
              .join("")}
          </g>
        </svg>
        <div class="graph-legend">
          ${activeSys
            .map(
              (s) =>
                `<span style="display:inline-flex;align-items:center;gap:6px;"><span class="nav-dot" style="background:${s.color}"></span>${escapeHtml(s.name)}</span>`
            )
            .join("")}
        </div>
      </div>
    `;

    const nodeEls = Array.from(mainEl.querySelectorAll(".graph-node"));
    const edgeEls = Array.from(mainEl.querySelectorAll(".graph-edge"));

    nodeEls.forEach((el) => {
      const nid = el.getAttribute("data-nid");
      el.addEventListener("mouseenter", () => {
        const connected = adj.get(nid) || new Set([nid]);
        nodeEls.forEach((n) => n.classList.toggle("dim", !connected.has(n.getAttribute("data-nid"))));
        edgeEls.forEach((ed) => {
          const match = ed.getAttribute("data-from") === nid || ed.getAttribute("data-to") === nid;
          ed.classList.toggle("highlight", match);
          ed.classList.toggle("dim", !match);
        });
      });
      el.addEventListener("mouseleave", () => {
        nodeEls.forEach((n) => n.classList.remove("dim"));
        edgeEls.forEach((ed) => { ed.classList.remove("highlight"); ed.classList.remove("dim"); });
      });
      el.addEventListener("click", () => {
        window.location.hash = el.getAttribute("data-href");
      });
    });
  }

  // ---------------- Private GitHub Gist Cloud Sync ----------------
  const SYNC_FILE = "med-wiki-sync.json";
  const SYNC_DESC = "Med-Wiki Private Study Sync (auto-managed)";
  const syncBtn = document.getElementById("syncBtn");
  const syncDot = document.getElementById("syncDot");
  const syncModal = document.getElementById("syncModal");
  const syncBackdrop = document.getElementById("syncBackdrop");
  const syncClose = document.getElementById("syncClose");
  const syncModalDot = document.getElementById("syncModalDot");
  const syncStatusText = document.getElementById("syncStatusText");
  const syncSetupSteps = document.getElementById("syncSetupSteps");
  const syncTokenInput = document.getElementById("syncTokenInput");
  const syncConnectBtn = document.getElementById("syncConnectBtn");
  const syncNowBtn = document.getElementById("syncNowBtn");
  const syncDisconnectBtn = document.getElementById("syncDisconnectBtn");

  let syncDebounceTimer = null;
  let syncInFlight = false;
  let lastPullAttempt = 0;

  function getSyncToken() {
    return (localStorage.getItem("medwiki-sync-token") || "").trim();
  }
  function getSyncGistId() {
    return (localStorage.getItem("medwiki-sync-gist") || "").trim();
  }
  function getLocalUpdatedAt() {
    return Number(localStorage.getItem("medwiki-sync-updated") || "0");
  }
  function isSyncDirty() {
    return localStorage.getItem("medwiki-sync-dirty") === "true";
  }

  function setSyncUI(state, text) {
    // state: idle | ok | busy | err
    if (syncDot) syncDot.className = `sync-dot ${state}`;
    if (syncModalDot) syncModalDot.className = `sync-dot ${state}`;
    if (syncStatusText && text) syncStatusText.textContent = text;
    if (syncBtn && text) syncBtn.title = `Cloud Sync: ${text}`;
    const connected = Boolean(getSyncToken());
    if (syncSetupSteps) syncSetupSteps.classList.toggle("hidden", connected);
    if (syncConnectBtn) syncConnectBtn.textContent = connected ? "Update Token" : "Connect & Sync";
    if (syncNowBtn) syncNowBtn.classList.toggle("hidden", !connected);
    if (syncDisconnectBtn) syncDisconnectBtn.classList.toggle("hidden", !connected);
  }

  function collectSyncPayload() {
    const pearls = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("medwiki-pearl-")) {
        const val = localStorage.getItem(k);
        if (val) pearls[k] = val;
      }
    }
    return {
      version: 1,
      updatedAt: getLocalUpdatedAt() || Date.now(),
      bookmarks,
      masteryMap,
      dueMap,
      pearls,
      recents
    };
  }

  function applySyncPayload(cloud, mergeMode) {
    if (!cloud || typeof cloud !== "object") return false;
    const localNewer = getLocalUpdatedAt() > (Number(cloud.updatedAt) || 0);

    if (Array.isArray(cloud.bookmarks)) {
      bookmarks = mergeMode
        ? Array.from(new Set([...bookmarks, ...cloud.bookmarks])).slice(0, 20)
        : cloud.bookmarks;
      saveJson("medwiki-bookmarks", bookmarks);
    }
    if (cloud.masteryMap && typeof cloud.masteryMap === "object") {
      masteryMap = mergeMode
        ? (localNewer ? { ...cloud.masteryMap, ...masteryMap } : { ...masteryMap, ...cloud.masteryMap })
        : { ...cloud.masteryMap };
      saveJson("medwiki-mastery", masteryMap);
    }
    if (cloud.dueMap && typeof cloud.dueMap === "object") {
      dueMap = mergeMode
        ? (localNewer ? { ...cloud.dueMap, ...dueMap } : { ...dueMap, ...cloud.dueMap })
        : { ...cloud.dueMap };
      saveJson("medwiki-due", dueMap);
    }
    if (Array.isArray(cloud.recents)) {
      recents = mergeMode
        ? Array.from(new Set([...recents, ...cloud.recents])).slice(0, 6)
        : cloud.recents;
      saveJson("medwiki-recents", recents);
    }
    if (cloud.pearls && typeof cloud.pearls === "object") {
      Object.entries(cloud.pearls).forEach(([k, v]) => {
        if (!k.startsWith("medwiki-pearl-")) return;
        const localVal = localStorage.getItem(k) || "";
        if (!mergeMode || !localVal || !localNewer) {
          localStorage.setItem(k, String(v));
        }
      });
    }
    const ts = Math.max(getLocalUpdatedAt(), Number(cloud.updatedAt) || Date.now());
    localStorage.setItem("medwiki-sync-updated", String(ts));
    return true;
  }

  async function ghGistFetch(url, token, options = {}) {
    const res = await fetch(url, {
      ...options,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      const msg = res.status === 401
        ? "Invalid token — please check your GitHub token."
        : res.status === 403
          ? "Token missing 'gist' permission."
          : `GitHub API error (${res.status})`;
      throw new Error(msg);
    }
    return res.json();
  }

  async function findOrCreateGist(token) {
    let gistId = getSyncGistId();
    if (gistId) {
      try {
        return await ghGistFetch(`https://api.github.com/gists/${gistId}`, token);
      } catch (err) {
        if (/Invalid token|permission/i.test(err.message)) throw err;
        localStorage.removeItem("medwiki-sync-gist");
      }
    }
    const list = await ghGistFetch("https://api.github.com/gists?per_page=100", token);
    const found = Array.isArray(list) && list.find((g) => g.files && g.files[SYNC_FILE]);
    if (found) {
      localStorage.setItem("medwiki-sync-gist", found.id);
      return await ghGistFetch(`https://api.github.com/gists/${found.id}`, token);
    }
    const payload = collectSyncPayload();
    const created = await ghGistFetch("https://api.github.com/gists", token, {
      method: "POST",
      body: JSON.stringify({
        description: SYNC_DESC,
        public: false,
        files: { [SYNC_FILE]: { content: JSON.stringify(payload, null, 2) } }
      })
    });
    localStorage.setItem("medwiki-sync-gist", created.id);
    localStorage.setItem("medwiki-sync-dirty", "false");
    return created;
  }

  async function pushToCloud() {
    const token = getSyncToken();
    if (!token || syncInFlight) return;
    if (!navigator.onLine) {
      setSyncUI("idle", "Offline — saved locally; will sync automatically when back online.");
      return;
    }
    syncInFlight = true;
    setSyncUI("busy", "Syncing changes to private GitHub Gist…");
    try {
      const gist = await findOrCreateGist(token);
      const payload = collectSyncPayload();
      await ghGistFetch(`https://api.github.com/gists/${gist.id}`, token, {
        method: "PATCH",
        body: JSON.stringify({
          files: { [SYNC_FILE]: { content: JSON.stringify(payload, null, 2) } }
        })
      });
      localStorage.setItem("medwiki-sync-dirty", "false");
      localStorage.setItem("medwiki-sync-updated", String(payload.updatedAt));
      const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setSyncUI("ok", `Synced at ${t} · Private Gist connected`);
    } catch (err) {
      setSyncUI("err", err.message || "Sync failed — will retry automatically.");
    } finally {
      syncInFlight = false;
    }
  }

  async function syncWithCloud(mergeMode = false) {
    const token = getSyncToken();
    if (!token || syncInFlight) return;
    if (!navigator.onLine) {
      setSyncUI("idle", "Offline — saved locally; will sync automatically when back online.");
      return;
    }
    syncInFlight = true;
    lastPullAttempt = Date.now();
    setSyncUI("busy", "Checking private GitHub Gist…");
    try {
      const gist = await findOrCreateGist(token);
      const fileObj = gist.files && gist.files[SYNC_FILE];
      let cloud = null;
      if (fileObj && fileObj.content) {
        try { cloud = JSON.parse(fileObj.content); } catch {}
      }
      const cloudTs = Number(cloud && cloud.updatedAt) || 0;
      const localTs = getLocalUpdatedAt();
      const dirty = isSyncDirty();

      if (cloud && (mergeMode || dirty)) {
        applySyncPayload(cloud, true);
        const merged = collectSyncPayload();
        merged.updatedAt = Date.now();
        await ghGistFetch(`https://api.github.com/gists/${gist.id}`, token, {
          method: "PATCH",
          body: JSON.stringify({
            files: { [SYNC_FILE]: { content: JSON.stringify(merged, null, 2) } }
          })
        });
        localStorage.setItem("medwiki-sync-updated", String(merged.updatedAt));
        localStorage.setItem("medwiki-sync-dirty", "false");
        renderRoute();
      } else if (cloud && cloudTs > localTs) {
        applySyncPayload(cloud, false);
        localStorage.setItem("medwiki-sync-dirty", "false");
        renderRoute();
      } else if (localTs > cloudTs) {
        const payload = collectSyncPayload();
        await ghGistFetch(`https://api.github.com/gists/${gist.id}`, token, {
          method: "PATCH",
          body: JSON.stringify({
            files: { [SYNC_FILE]: { content: JSON.stringify(payload, null, 2) } }
          })
        });
        localStorage.setItem("medwiki-sync-dirty", "false");
      }

      const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setSyncUI("ok", `Synced at ${t} · Private Gist connected`);
    } catch (err) {
      setSyncUI("err", err.message || "Sync failed — check your token or connection.");
    } finally {
      syncInFlight = false;
    }
  }

  function scheduleSyncPush() {
    localStorage.setItem("medwiki-sync-updated", String(Date.now()));
    localStorage.setItem("medwiki-sync-dirty", "true");
    if (!getSyncToken()) return;
    clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(() => {
      pushToCloud();
    }, 1800);
  }

  function openSyncModal() {
    if (!syncModal) return;
    if (syncTokenInput) syncTokenInput.value = getSyncToken();
    const connected = Boolean(getSyncToken());
    if (!connected) {
      setSyncUI("idle", "Not connected — study progress is currently saved on this device only.");
    }
    syncModal.classList.remove("hidden");
    if (syncTokenInput && !connected) syncTokenInput.focus();
  }

  function closeSyncModal() {
    if (syncModal) syncModal.classList.add("hidden");
  }

  if (syncBtn) syncBtn.addEventListener("click", openSyncModal);
  if (syncBackdrop) syncBackdrop.addEventListener("click", closeSyncModal);
  if (syncClose) syncClose.addEventListener("click", closeSyncModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && syncModal && !syncModal.classList.contains("hidden")) {
      closeSyncModal();
    }
    if (e.key === "Escape" && imgLightbox && !imgLightbox.classList.contains("hidden")) {
      closeImgLightbox();
    }
  });

  // ---------------- Clinical Image Lightbox & Study Mode Caption Reveal ----------------
  const imgLightbox = document.getElementById("imgLightbox");
  const imgLightboxBackdrop = document.getElementById("imgLightboxBackdrop");
  const imgLightboxClose = document.getElementById("imgLightboxClose");
  const imgLightboxImg = document.getElementById("imgLightboxImg");
  const imgLightboxCaption = document.getElementById("imgLightboxCaption");

  function openImgLightbox(src, caption) {
    if (!imgLightbox || !imgLightboxImg) return;
    imgLightboxImg.src = src;
    imgLightboxImg.alt = caption || "Clinical figure";
    if (imgLightboxCaption) {
      imgLightboxCaption.textContent = caption || "";
      imgLightboxCaption.classList.toggle("hidden", !caption);
    }
    imgLightbox.classList.remove("hidden");
  }

  function closeImgLightbox() {
    if (!imgLightbox) return;
    imgLightbox.classList.add("hidden");
    if (imgLightboxImg) imgLightboxImg.src = "";
  }

  if (imgLightboxBackdrop) imgLightboxBackdrop.addEventListener("click", closeImgLightbox);
  if (imgLightboxClose) imgLightboxClose.addEventListener("click", closeImgLightbox);

  document.addEventListener("click", (e) => {
    const cap = e.target.closest(".clinical-caption");
    if (cap && readingMode === "study" && !cap.classList.contains("revealed")) {
      cap.classList.add("revealed");
      return;
    }
    const img = e.target.closest(".clinical-figure img[data-zoom-src]");
    if (img) {
      const capText = readingMode === "study" ? "" : img.getAttribute("data-zoom-cap") || "";
      openImgLightbox(img.getAttribute("data-zoom-src"), capText);
    }
  });

  if (syncConnectBtn) {
    syncConnectBtn.addEventListener("click", async () => {
      const raw = (syncTokenInput && syncTokenInput.value || "").trim();
      if (!raw) {
        setSyncUI("err", "Please paste your GitHub Personal Access Token first.");
        return;
      }
      localStorage.setItem("medwiki-sync-token", raw);
      localStorage.removeItem("medwiki-sync-gist");
      await syncWithCloud(true);
    });
  }

  if (syncNowBtn) {
    syncNowBtn.addEventListener("click", () => syncWithCloud(true));
  }

  if (syncDisconnectBtn) {
    syncDisconnectBtn.addEventListener("click", () => {
      localStorage.removeItem("medwiki-sync-token");
      localStorage.removeItem("medwiki-sync-gist");
      localStorage.removeItem("medwiki-sync-dirty");
      if (syncTokenInput) syncTokenInput.value = "";
      setSyncUI("idle", "Disconnected — local study progress is still safe on this device.");
    });
  }

  window.addEventListener("online", () => {
    if (getSyncToken()) syncWithCloud(isSyncDirty());
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && getSyncToken() && Date.now() - lastPullAttempt > 30000) {
      syncWithCloud(false);
    }
  });

  // ---------------- Router ----------------
  function getHash() {
    return (window.location.hash || "#home").replace(/^#/, "");
  }

  function syncMobileTabs(hash) {
    document.querySelectorAll(".tab-item[data-tab]").forEach((t) => {
      const tab = t.getAttribute("data-tab");
      const active =
        (tab === "home" && (!hash || hash === "home")) ||
        (tab === "symptoms" && hash.startsWith("symptoms")) ||
        (tab === "quiz" && (hash === "quiz" || hash === "flashcards")) ||
        (tab === "toolkit" && (hash === "toolkit" || hash === "emergencies" || hash === "osce" || hash === "pharmacology"));
      t.classList.toggle("active", active);
    });
  }

  function renderRoute() {
    if (scrollSpyCleanup) {
      scrollSpyCleanup();
      scrollSpyCleanup = null;
    }
    const hash = getHash();
    closeSidebar();
    renderSidebar(hash);
    syncMobileTabs(hash);

    if (!hash || hash === "home") renderHome();
    else if (hash === "symptoms") renderSymptoms(null);
    else if (hash.startsWith("symptoms/")) renderSymptoms(hash.slice("symptoms/".length));
    else if (hash === "quiz") renderQuiz();
    else if (hash === "flashcards") renderFlashcards();
    else if (hash === "compare") renderCompare();
    else if (hash === "graph") renderGraph();
    else if (hash === "emergencies") renderEmergencies();
    else if (hash === "osce") renderOsce();
    else if (hash === "pharmacology") renderPharmacology();
    else if (hash === "mnemonics") renderMnemonics();
    else if (hash === "toolkit") renderToolkit();
    else if (hash === "builder") renderBuilder();
    else if (hash.startsWith("system/")) renderSystem(hash.slice("system/".length));
    else if (hash.includes("/")) {
      activeArticleTab = "all";
      popoverEl.classList.add("hidden");
      renderArticle(hash.split("/")[1]);
    }
    else renderHome();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", renderRoute);
  renderRoute();

  // Initialize Cloud Sync on startup if connected
  if (getSyncToken()) {
    syncWithCloud(false);
  } else {
    setSyncUI("idle", "Not connected — study progress is currently saved on this device only.");
  }

  // Register offline Service Worker over http(s)
  if ("serviceWorker" in navigator && /^https?:/.test(window.location.protocol)) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
