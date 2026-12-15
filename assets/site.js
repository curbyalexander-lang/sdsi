/* Shared scripts for the SDSI site. Reads the project list from projects.js. */
(function () {
  "use strict";
  var P = window.SDSI_PROJECTS || [];
  var LENSES = ["History", "Civics & government", "Politics", "Economics", "Geography"];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function link(p) { return "project.html?id=" + encodeURIComponent(p.id); }
  function play(p) { return "projects/" + p.id + "/index.html"; }
  function thumb(p) { return "projects/" + p.id + "/thumbnail.jpg"; }

  /* ---------- rule card on the home page ---------- */
  var card = $("ruleCard");
  if (card) {
    var withRules = P.filter(function (p) { return p.rule; });
    var i = 0;
    var showRule = function (animate) {
      if (!withRules.length) return;
      var p = withRules[i], r = p.rule;
      card.querySelector(".src").innerHTML = 'Rule from <a href="' + link(p) + '">' + esc(p.title) + "</a>, designed by " + esc(p.designer);
      card.querySelector(".rc-grid").innerHTML =
        '<dt>If</dt><dd class="ifthen">' + esc(r.ifThen[0]) + "</dd>" +
        '<dt>then</dt><dd class="ifthen">' + esc(r.ifThen[1]) + ".</dd>" +
        '<dt class="claimrow">Claim</dt><dd class="claimrow">' + esc(r.claim) + "</dd>" +
        '<dt>Evidence</dt><dd><span class="ev">' + esc(r.evidence) + "</span></dd>" +
        '<dt>Confidence</dt><dd><span class="conf ' + esc(r.confidence) + '">' + esc(r.confidence) + "</span></dd>";
      card.querySelector(".count").textContent = "Rule " + (i + 1) + " of " + withRules.length + " from the Showcase";
      if (animate) { card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap"); }
    };
    showRule(false);
    var next = $("nextRule");
    if (withRules.length < 2) next.hidden = true;
    next.addEventListener("click", function () { i = (i + 1) % withRules.length; showRule(true); });
  }

  /* ---------- project cards ---------- */
  function cardHTML(p) {
    return '<article class="proj">' +
      '<a class="shot" href="' + link(p) + '" aria-label="About ' + esc(p.title) + '"><img src="' + thumb(p) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'"></a>' +
      '<div class="meta"><span class="lens-chip">' + esc(p.lens) + "</span>" + (p.setting ? ", " + esc(p.setting) : "") + "</div>" +
      '<h3><a href="' + link(p) + '">' + esc(p.title) + "</a></h3>" +
      '<div class="by">Designed by ' + esc(p.designer) + "</div>" +
      '<p class="q"><b>Compelling question:</b> ' + esc(p.question) + "</p>" +
      '<div class="actions"><a class="btn small" href="' + play(p) + '" target="_blank" rel="noopener">Play</a>' +
      '<a class="btn quiet small" href="' + link(p) + '">About this project</a></div></article>';
  }

  var preview = $("showcasePreview");
  if (preview) preview.innerHTML = P.slice(-3).reverse().map(cardHTML).join("");
  var countEl = $("projectCount");
  if (countEl) countEl.textContent = P.length === 1 ? "See the project" : "See all " + P.length + " projects";

  var grid = $("showcaseGrid");
  if (grid) {
    var filters = $("filters"), current = "All";
    var counts = {};
    P.forEach(function (p) { counts[p.lens] = (counts[p.lens] || 0) + 1; });
    var render = function () {
      var list = P.filter(function (p) { return current === "All" || p.lens === current; }).slice().reverse();
      grid.innerHTML = list.length ? list.map(cardHTML).join("") :
        '<div class="empty">No ' + esc(current) + " projects yet. Projects from this lens will appear here once they are added.</div>";
      filters.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lens === current ? "true" : "false"); });
    };
    filters.innerHTML = ["All"].concat(LENSES).map(function (l) {
      var n = l === "All" ? P.length : (counts[l] || 0);
      return '<button type="button" data-lens="' + esc(l) + '">' + esc(l) + '<span class="n">' + n + "</span></button>";
    }).join("");
    filters.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { current = b.dataset.lens; render(); } });
    render();
  }

  /* ---------- single project page ---------- */
  var pageEl = $("projectPage");
  if (pageEl) {
    var id = new URLSearchParams(location.search).get("id");
    var p = P.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      pageEl.innerHTML = '<div class="page-head"><h1>Project not found</h1><p class="lede">This link doesn\'t match a project in the Showcase. <a href="showcase.html">Browse all projects</a>.</p></div>';
      return;
    }
    document.title = p.title + " | SDSI Showcase";
    var fact = function (k, v) { return v ? "<div><dt>" + k + "</dt><dd>" + esc(v) + "</dd></div>" : ""; };
    pageEl.innerHTML =
      '<div class="proj-head"><div>' +
        '<p class="soft small"><a href="showcase.html">Showcase</a> / <span class="lens-chip">' + esc(p.lens) + "</span></p>" +
        "<h1>" + esc(p.title) + "</h1>" +
        '<p class="q"><b>Compelling question:</b> ' + esc(p.question) + "</p>" +
        '<p class="soft" style="margin-top:14px;max-width:60ch">' + esc(p.summary) + "</p>" +
        '<div class="btn-row"><a class="btn" href="' + play(p) + '" target="_blank" rel="noopener">Play in a new tab</a><a class="btn quiet" href="#play">Play on this page</a></div>' +
      "</div><dl class=\"facts\">" +
        fact("Designer", p.designer) + fact("Lens", p.lens) + fact("Setting", p.setting) + fact("Player role", p.role) +
        fact("Game type", p.gameType) + fact("Play time", p.playTime) + fact("Audience", p.audience) + fact("Cohort", p.cohort) +
      "</dl></div>" +
      '<section class="band"><div class="section-head"><h2>The model</h2><p>Each rule is a claim about how the world worked, backed by evidence. Open Designer\'s Notes in the game to read every rule with its claim, evidence, and confidence.</p></div>' +
        '<ol class="rules-list">' + (p.rules || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol>" +
        ((p.leftOut || p.voices) ? '<div class="two-up" style="margin-top:28px">' +
          (p.leftOut ? "<div><h3>What the model leaves out</h3><p class=\"soft\" style=\"margin-top:8px\">" + esc(p.leftOut) + "</p></div>" : "") +
          (p.voices ? "<div><h3>Whose voices are missing</h3><p class=\"soft\" style=\"margin-top:8px\">" + esc(p.voices) + "</p></div>" : "") + "</div>" : "") +
      "</section>" +
      '<section class="band" id="play" style="padding-top:40px"><div class="player"><div class="player-bar"><span>' + esc(p.title) + ", by " + esc(p.designer) + "</span>" +
        '<a class="btn small quiet" href="' + play(p) + '" target="_blank" rel="noopener">Open full screen</a></div>' +
        '<iframe src="' + play(p) + '" title="' + esc(p.title) + ' (playable simulation)" loading="lazy"></iframe></div></section>';
  }

  /* ---------- copy buttons for prompts ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var src = $(b.dataset.copy), status = b.parentNode.querySelector(".status");
      var done = function (ok) { if (status) status.textContent = ok ? "Copied." : "Select the text and copy it."; };
      if (navigator.clipboard) navigator.clipboard.writeText(src.textContent).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  });
})();
