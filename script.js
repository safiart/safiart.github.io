// Renders the site from data.js. You shouldn't need to edit this file.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Site text
  document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = SITE[el.dataset.site] || ""; });
  $("#year").textContent = new Date().getFullYear();
  $("#hero-facts").innerHTML = (SITE.facts || []).map((f) => `<li>${esc(f)}</li>`).join("");
  // Faint diagonal logo pattern behind the hero: draw one tile (two staggered logos) and repeat it.
  const pattern = $("#hero-pattern");
  const patternOpacity = SITE.patternOpacity ?? 0.04;
  if (patternOpacity > 0) {
    const logo = new Image();
    logo.onload = () => {
      const tile = 220, w = 56, h = (w * logo.naturalHeight) / logo.naturalWidth, dpr = 2;
      const cv = document.createElement("canvas");
      cv.width = cv.height = tile * dpr;
      const g = cv.getContext("2d");
      g.scale(dpr, dpr);
      g.drawImage(logo, 27, 22, w, h);
      g.drawImage(logo, 27 + tile / 2, 22 + tile / 2, w, h);
      pattern.style.setProperty("--pattern", `url(${cv.toDataURL()})`);
      pattern.style.opacity = patternOpacity;
    };
    logo.src = "images/logo-white.png";
  } else {
    pattern.hidden = true;
  }
  $("#tools").innerHTML = (SITE.tools || []).map((t) => `<li>${esc(t)}</li>`).join("");
  $("#footer-links").innerHTML =
    Object.entries(SITE.links || {}).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("") +
    `<a href="mailto:${esc(SITE.email)}">Email</a>`;

  // Experience timeline (hidden when EXPERIENCE is missing or empty)
  const jobs = typeof EXPERIENCE !== "undefined" ? EXPERIENCE : [];
  if (jobs.length) {
    $("#timeline").innerHTML = jobs.map((j) => `<li class="job">
      <div class="job-head">
        <div><h3>${esc(j.role)}</h3>
          <p class="job-org"><strong>${esc(j.company)}</strong>${j.location ? ` · ${esc(j.location)}` : ""}</p></div>
        <span class="job-dates">${esc(j.dates)}</span>
      </div>
      ${j.summary ? `<p class="job-summary">${esc(j.summary)}</p>` : ""}
      ${(j.points || []).length ? `<ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </li>`).join("");
  } else {
    $("#experience").hidden = true;
    document.querySelector('a[href="#experience"]')?.remove();
  }

  // Contact form → FormSubmit (free, no account). First submission sends a confirmation email to SITE.email.
  const form = $("#contact-form");
  form.action = "https://formsubmit.co/" + SITE.email.trim();
  $("#next-url").value = new URL("thanks.html", location.href).href;
  $("#mailto-link").href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Project enquiry");

  // A project's videos: "videos" is a list of { src, poster }; the older single "video" link still works.
  const videosOf = (p) => [
    ...(p.video ? [{ src: p.video }] : []),
    ...(p.videos || []).map((v) => (typeof v === "string" ? { src: v } : v)),
  ];

  // Tiles: image on top, title in a solid bar underneath (never over the artwork).
  // Very wide or tall pieces are shown whole ("contain") over a soft blurred copy instead of being cropped.
  // Per project you can force it with thumbFit: "cover" | "contain", and nudge a crop with thumbPosition: "50% 20%".
  const tile = (p, i) => {
    const vids = videosOf(p);
    const thumb = p.thumb || (p.images && p.images[0]) || (vids[0] && vids[0].poster);
    const fit = p.thumbFit ? ` data-fit="${esc(p.thumbFit)}"` : "";
    const pos = p.thumbPosition ? ` style="object-position:${esc(p.thumbPosition)}"` : "";
    const media = thumb
      ? `<div class="tile-bg" style="background-image:url('${esc(encodeURI(thumb))}')"></div>
         <img src="${esc(thumb)}" alt="${esc(p.title)}" loading="lazy"${fit}${pos}>`
      : `<div class="placeholder"><img src="images/logo-white.png" alt=""></div>`;
    return `<button class="tile" data-i="${i}" data-cat="${esc(p.category)}">
      <div class="tile-media">${media}${vids.length ? `<span class="play">▶ ${vids.length > 1 ? vids.length + " videos" : "video"}</span>` : ""}</div>
      <div class="caption"><span>${esc(p.category)}</span><h3>${esc(p.title)}</h3></div>
    </button>`;
  };
  $("#grid").innerHTML = PROJECTS.map(tile).join("");
  $("#featured").innerHTML = PROJECTS.map((p, i) => (p.featured ? tile(p, i) : "")).join("");

  // Decide per thumbnail: crop to fill ("cover") or show whole ("contain"), based on how far
  // the artwork's shape is from the tile's shape. Wide turnarounds and tall paintings get "contain".
  const fitThumb = (img) => {
    if (img.dataset.fit || !img.naturalWidth) return;
    const box = img.parentElement.getBoundingClientRect();
    const tileRatio = box.width && box.height ? box.width / box.height : 4 / 3;
    const r = img.naturalWidth / img.naturalHeight;
    img.dataset.fit = r > tileRatio * 1.45 || r < tileRatio * 0.7 ? "contain" : "cover";
  };
  document.querySelectorAll(".tile-media > img").forEach((img) => {
    if (img.complete) fitThumb(img); else img.addEventListener("load", () => fitThumb(img), { once: true });
  });

  // Filters (only categories that have projects)
  const used = CATEGORIES.filter((c) => PROJECTS.some((p) => p.category === c));
  const filters = $(".filters");
  filters.innerHTML = ["All", ...used].map((c, i) =>
    `<button class="filter${i ? "" : " active"}" role="tab" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    filters.querySelectorAll(".filter").forEach((f) => f.classList.toggle("active", f === b));
    document.querySelectorAll("#grid .tile").forEach((t) =>
      t.classList.toggle("hide", b.dataset.cat !== "All" && t.dataset.cat !== b.dataset.cat));
  });

  // Project viewer (ArtStation-style): all of a project's media stacked vertically,
  // side arrows / ← → keys switch to the previous or next project.
  const lb = $("#lightbox");
  const scroller = $("#lb-scroll");
  let cur = 0;
  // Browse order = the tiles currently shown in the grid (respects the active filter).
  const visible = () => [...document.querySelectorAll("#grid .tile:not(.hide)")].map((t) => +t.dataset.i);

  const mediaHtml = (p) => {
    const imgs = (p.images || []).map((src) => `<img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy">`);
    const vids = videosOf(p).map((v) => /\.mp4($|\?)/i.test(v.src)
      ? `<video src="${esc(v.src)}"${v.poster ? ` poster="${esc(v.poster)}"` : ""} controls loop muted playsinline preload="metadata"></video>`
      : `<div class="lb-embed"><iframe src="${esc(v.src)}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>`);
    const items = p.videoFirst ? [...vids, ...imgs] : [...imgs, ...vids];
    return items.length ? items.join("") : `<div class="placeholder-big">Images coming soon</div>`;
  };

  // Videos play while on screen and pause when scrolled away (saves data on phones).
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) en.target.play().catch(() => {}); else en.target.pause();
  }), { root: scroller, threshold: 0.4 }) : null;

  const neighbours = () => {
    const v = visible(); const pos = v.indexOf(cur);
    if (pos < 0 || v.length < 2) return [null, null];
    return [v[(pos - 1 + v.length) % v.length], v[(pos + 1) % v.length]];
  };

  const render = () => {
    const p = PROJECTS[cur];
    if (io) io.disconnect();
    $("#lb-stack").innerHTML = mediaHtml(p);
    $("#lb-title").textContent = p.title;
    $("#lb-cat").textContent = p.category;
    $("#lb-desc").textContent = p.description || "";
    const v = visible(), pos = v.indexOf(cur);
    $("#lb-count").textContent = pos >= 0 ? `Project ${pos + 1} of ${v.length}` : "";
    const [prev, next] = neighbours();
    $(".lb-prev").hidden = prev === null; $(".lb-next").hidden = next === null;
    $("#lb-prev-title").textContent = prev !== null ? PROJECTS[prev].title : "";
    $("#lb-next-title").textContent = next !== null ? PROJECTS[next].title : "";
    if (io) $("#lb-stack").querySelectorAll("video").forEach((el) => io.observe(el));
    scroller.scrollTop = 0;
  };
  const open = (i) => {
    cur = i; render(); lb.hidden = false; document.body.style.overflow = "hidden";
    scroller.focus({ preventScroll: true });
  };
  const close = () => {
    lb.hidden = true; if (io) io.disconnect(); $("#lb-stack").innerHTML = ""; document.body.style.overflow = "";
  };
  const step = (d) => { const n = neighbours()[d < 0 ? 0 : 1]; if (n !== null) { cur = n; render(); } };

  document.addEventListener("click", (e) => {
    const t = e.target.closest(".tile"); if (t) open(+t.dataset.i);
  });
  $(".lb-close").onclick = close;
  $(".lb-prev").onclick = () => step(-1);
  $(".lb-next").onclick = () => step(1);
  // Clicking the empty dark space around the artwork closes the viewer.
  scroller.addEventListener("click", (e) => { if (e.target === scroller || e.target.classList.contains("lb-layout")) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
})();
