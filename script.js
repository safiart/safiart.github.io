// Renders the site from data.js. You shouldn't need to edit this file.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Site text
  document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = SITE[el.dataset.site] || ""; });
  $("#year").textContent = new Date().getFullYear();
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

  // Tiles
  const tile = (p, i) => {
    const vids = videosOf(p);
    const thumb = p.thumb || (p.images && p.images[0]) || (vids[0] && vids[0].poster);
    const media = thumb
      ? `<img src="${esc(thumb)}" alt="${esc(p.title)}" loading="lazy">`
      : `<div class="placeholder"><img src="images/logo-white.png" alt=""></div>`;
    return `<button class="tile" data-i="${i}" data-cat="${esc(p.category)}">
      ${media}${vids.length ? `<span class="play">▶ ${vids.length > 1 ? vids.length + " videos" : "video"}</span>` : ""}
      <div class="caption"><span>${esc(p.category)}</span><h3>${esc(p.title)}</h3></div>
    </button>`;
  };
  $("#grid").innerHTML = PROJECTS.map(tile).join("");
  $("#featured").innerHTML = PROJECTS.map((p, i) => (p.featured ? tile(p, i) : "")).join("");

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

  // Lightbox
  const lb = $("#lightbox");
  let cur = 0, img = 0;
  const visible = () => [...document.querySelectorAll("#grid .tile:not(.hide)")].map((t) => +t.dataset.i);

  const mediaFor = (p, k) => {
    const imgs = (p.images || []).map((src) => ({ src }));
    const vids = videosOf(p).map((v) => ({ video: v.src, poster: v.poster }));
    const items = p.videoFirst ? [...vids, ...imgs] : [...imgs, ...vids];
    if (!items.length) return { html: `<div class="placeholder-big">Images coming soon</div>`, items };
    const it = items[Math.min(k, items.length - 1)];
    if (it.video) {
      return { items, html: /\.mp4($|\?)/i.test(it.video)
        ? `<video src="${esc(it.video)}"${it.poster ? ` poster="${esc(it.poster)}"` : ""} controls autoplay loop muted playsinline></video>`
        : `<iframe src="${esc(it.video)}" allow="autoplay; fullscreen" allowfullscreen></iframe>` };
    }
    return { items, html: `<img src="${esc(it.src)}" alt="${esc(p.title)}">` };
  };

  const render = () => {
    const p = PROJECTS[cur];
    const { html, items } = mediaFor(p, img);
    $("#lb-media").innerHTML = html;
    $("#lb-title").textContent = p.title;
    $("#lb-cat").textContent = p.category;
    $("#lb-desc").textContent = p.description || "";
    $("#lb-thumbs").innerHTML = items.length > 1
      ? items.map((it, k) => `<img src="${esc(it.src || it.poster || "images/logo-white.png")}" data-k="${k}" class="${k === img ? "active" : ""}${it.video ? " is-video" : ""}" alt="${it.video ? "Video" : ""}">`).join("")
      : "";
  };
  const open = (i) => { cur = i; img = 0; render(); lb.hidden = false; document.body.style.overflow = "hidden"; };
  const close = () => { lb.hidden = true; $("#lb-media").innerHTML = ""; document.body.style.overflow = ""; };
  const step = (d) => { const v = visible(); const pos = v.indexOf(cur); cur = v[(pos + d + v.length) % v.length] ?? cur; img = 0; render(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest(".tile"); if (t) open(+t.dataset.i);
  });
  $(".lb-close").onclick = close;
  $(".lb-prev").onclick = () => step(-1);
  $(".lb-next").onclick = () => step(1);
  $("#lb-thumbs").onclick = (e) => { if (e.target.dataset.k) { img = +e.target.dataset.k; render(); } };
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
})();
