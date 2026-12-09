/* =====================================================================
   CORE.JS — 7 şablonun ortak motoru (bağımlılıksız, ~ES2020)
   - Veriyi (window.CV) hazırlar, toplamları HESAPLAR (elle sayı yazılmaz)
   - [data-bind] → metin bağlama   ·   [data-render] → bileşen üretme
   - Arşiv: arama (Türkçe karakter duyarsız) + tür/konu/yıl filtresi + sıralama
   - Gezinme: mobil menü, scrollspy, başlık gölgesi, reveal, yukarı çık
   Her şablon aynı HTML iskeletini değil, aynı VERİ ve DAVRANIŞI paylaşır.
   ===================================================================== */
(function () {
  "use strict";
  const CV = window.CV;
  const BASE = document.currentScript ? new URL("../", document.currentScript.src).href : "../../shared/";
  if (!CV) { console.error("CV verisi yüklenemedi: shared/data/cv.js"); return; }
  document.documentElement.classList.remove("no-js");

  /* ---------- Yardımcılar ---------- */
  const U = {};
  U.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  U.norm = (s) => String(s ?? "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  U.num = (n) => Number(n).toLocaleString("tr-TR");
  U.titleTr = (s) => s.toLocaleLowerCase("tr").replace(/(^|[\s\-(\/])(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase("tr"));
  U.isUpper = (s) => s === s.toLocaleUpperCase("tr") && /\p{L}/u.test(s);
  U.person = (raw) => (U.isUpper(raw) ? U.titleTr(raw) : raw);
  U.isMe = (raw) => { const n = U.norm(raw).replace(/\s+/g, " ").trim(); return n.includes("cam ertugrul") || n.includes("ertugrul cam"); };
  U.authors = (str, max) => {
    const list = str.split(",").map((s) => s.trim()).filter(Boolean);
    const out = list.map((a) => (U.isMe(a) ? `<strong class="me">${U.esc(U.person(a))}</strong>` : U.esc(U.person(a))));
    if (max && out.length > max) return out.slice(0, max).join(", ") + ` <span class="muted">+${out.length - max}</span>`;
    return out.join(", ");
  };
  U.authorsPlain = (str) => str.split(",").map((s) => U.person(s.trim())).join(", ");
  U.doi = (d) => (d ? "https://doi.org/" + d.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi\.org\//i, "") : null);
  U.range = (s, e, current) => (current ? `${s} – günümüz` : !e || e === s ? `${s}` : `${s} – ${e}`);
  U.hl = (text, q) => {
    const safe = U.esc(text);
    if (!q) return safe;
    // Türkçe duyarsız vurgulama: normalize edilmiş metin üzerinde konum bul, orijinalden kes
    const n = U.norm(text), qn = U.norm(q);
    if (!qn || n.length !== text.length) return safe;
    let out = "", i = 0, idx;
    while ((idx = n.indexOf(qn, i)) !== -1) { out += U.esc(text.slice(i, idx)) + "<mark>" + U.esc(text.slice(idx, idx + qn.length)) + "</mark>"; i = idx + qn.length; }
    return out + U.esc(text.slice(i));
  };
  U.el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content; };
  U.newTab = '<span class="sr-only"> (yeni sekmede açılır)</span>';
  U.icon = {
    close: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    print: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/></svg>'
  };

  /* ---------- Veri hazırlığı ---------- */
  const TYPES = {
    intl: { label: "Uluslararası makale", short: "Uluslararası", badge: "badge--intl" },
    natl: { label: "Ulusal makale", short: "Ulusal", badge: "badge--natl" },
    conf: { label: "Bildiri", short: "Bildiri", badge: "badge--conf" },
    book: { label: "Kitap bölümü", short: "Kitap", badge: "badge--book" }
  };
  const TOPICS = [
    { k: "lfc", label: "Yük-frekans kontrolü", re: /load.?frequency|yuk.?frekans/ },
    { k: "wind", label: "Rüzgâr enerjisi", re: /wind|ruzgar|pitch|turbin|blade|kanat|rayleigh|elmadag|amasra/ },
    { k: "solar", label: "Güneş enerjisi ve PV", re: /solar|photovoltaic|fotovoltaik|\bpv\b|gunes|\bges\b/ },
    { k: "vpp", label: "Sanal güç santrali ve piyasa", re: /virtual power|sanal guc|day.?ahead|gun oncesi|bidding|unit commitment|electricity market|piyasa/ },
    { k: "rail", label: "Raylı sistemler", re: /rail|rayli|subway|train|coasting|driving|surus/ },
    { k: "grid", label: "Şebeke, dağıtım ve e-mobilite", re: /smart grid|akilli sebeke|mikro sebeke|micro.?grid|distribution|dagitim|cable fault|kablo|demand.?side|talep taraf|dsm|electrical vehicle|elektrikle calisan|charging|sarj|energy storage|enerji depolama|energy quality|enerji kalitesi/ },
    { k: "dispatch", label: "Ekonomik yük dağıtımı ve güç akışı", re: /dispatch|yuk dagitim|ekonomik dagitim|power flow|guc akis|reactive power|reaktif/ },
    { k: "plant", label: "Termik ve hidroelektrik santraller", re: /thermal|termik|hydro|hidroelektrik|boiler/ },
    { k: "ai", label: "Yapay zekâ ve optimizasyon", re: /fuzzy|bulanik|genetic|genetik|neural|sinir ag|anfis|swarm|suru|optimi|algorithm|algoritma|colony|kolon|machine learning|yapay zek|forecast|tahmin|ahp|vikor/ }
  ];
  const P = CV.publications;
  const pubs = [];
  [["international", "intl"], ["national", "natl"], ["conferences", "conf"], ["books", "book"]].forEach(([src, type]) =>
    P[src].forEach((p, i) => {
      const hay = U.norm([p.t, p.tAlt, p.v, p.a].join(" "));
      const topicHay = U.norm([p.t, p.tAlt].join(" "));
      pubs.push({ ...p, type, id: `${type}-${i + 1}`, hay, topics: TOPICS.filter((t) => t.re.test(topicHay)).map((t) => t.k) });
    })
  );
  pubs.sort((a, b) => b.y - a.y);

  const nowYear = Number(CV.meta.processed.slice(0, 4));
  const isLead = (p) => p.leader && U.isMe(p.leader);
  const count = {
    intl: P.international.length, natl: P.national.length, conf: P.conferences.length, book: P.books.length,
    articles: P.international.length + P.national.length,
    allPubs: pubs.length,
    projects: CV.projects.length,
    projectsLed: CV.projects.filter(isLead).length,
    tubitak: CV.projects.filter((p) => p.funder === "TÜBİTAK").length,
    theses: CV.theses.length,
    thesesPhd: CV.theses.filter((t) => t.level === "Doktora").length,
    thesesMsc: CV.theses.filter((t) => t.level !== "Doktora").length,
    thesesOngoing: CV.theses.filter((t) => t.status === "Devam Ediyor").length,
    thesesDone: CV.theses.filter((t) => t.status === "Tamamlandı").length,
    admin: CV.adminRoles.length,
    courses: CV.courses.length,
    editorships: CV.editorships.length,
    awards: CV.awards.length,
    profiles: CV.profiles.filter((p) => p.url).length,
    careerYears: nowYear - CV.academicRanks[CV.academicRanks.length - 1].year,
    firstYear: Math.min(...pubs.map((p) => p.y)),
    lastYear: Math.max(...pubs.map((p) => p.y))
  };
  TOPICS.forEach((t) => (t.count = pubs.filter((p) => p.topics.includes(t.k)).length));

  const API = (window.Portfolio = { CV, U, TYPES, TOPICS, pubs, count, renderers: {} });

  /* ---------- Bağlama: data-bind="metrics.scopus.citations" | "count.articles" ---------- */
  function resolve(path) {
    const [root, ...rest] = path.split(".");
    let v = root === "count" ? count : root === "person" ? CV.person : root === "metrics" ? CV.metrics : CV[root];
    for (const k of rest) v = v?.[k];
    return v;
  }
  function bind(scope = document) {
    scope.querySelectorAll("[data-bind]").forEach((el) => {
      const v = resolve(el.dataset.bind);
      if (v === undefined || v === null) return;
      el.textContent = typeof v === "number" && el.dataset.raw === undefined ? U.num(v) : v;
    });
  }

  /* ---------- Yayın künyesi ---------- */
  function citation(p) {
    return `${U.authorsPlain(p.a)} (${p.y}). ${p.t}. ${p.v}${p.d ? ", " + p.d : ""}.${p.doi ? " https://doi.org/" + p.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "") : ""}`;
  }
  const CITE = document.body.hasAttribute("data-cite");
  function pubItem(p, q, opts = {}) {
    const doi = U.doi(p.doi);
    const tag = opts.tag || "li";
    return `<${tag} class="pub" data-type="${p.type}">
      <p class="pub__meta"><span class="pub__year">${p.y}</span><span class="badge ${TYPES[p.type].badge}">${TYPES[p.type].label}</span></p>
      <h4 class="pub__title">${U.hl(p.t, q)}${p.tAlt ? `<span class="pub__alt" lang="en">${U.hl(p.tAlt, q)}</span>` : ""}</h4>
      <p class="pub__authors">${U.authors(p.a, opts.maxAuthors)}</p>
      <p class="pub__venue"><em>${U.hl(p.v, q)}</em>${p.d ? `, ${U.esc(p.d)}` : ""}</p>
      ${doi || CITE ? `<p class="pub__links">${doi ? `<a href="${doi}" target="_blank" rel="noopener">DOI: ${U.esc(p.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi\.org\//i, ""))} ${U.icon.ext}${U.newTab}</a>` : ""}${CITE ? `<button type="button" data-cite="${p.id}">Atıf bilgisini kopyala</button>` : ""}</p>` : ""}
    </${tag}>`;
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-cite]");
    if (!b) return;
    const p = pubs.find((x) => x.id === b.dataset.cite);
    const text = citation(p);
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    const old = b.textContent; b.textContent = "Kopyalandı ✓"; setTimeout(() => (b.textContent = old), 1600);
  });

  /* ---------- Arşiv bileşeni ---------- */
  function archive(el) {
    const types = (el.dataset.types || "intl,natl,conf,book").split(",");
    const facets = (el.dataset.facets || "type,topic,year").split(",");
    const pageSize = Number(el.dataset.page || 12);
    const grouped = el.dataset.group !== "none";
    const useUrl = el.dataset.url === "true";
    const pool = pubs.filter((p) => types.includes(p.type));
    const st = { q: "", type: "all", topic: "all", decade: "all", sort: "desc", shown: pageSize };
    if (useUrl) {
      const sp = new URLSearchParams(location.search);
      ["q", "type", "topic", "decade", "sort"].forEach((k) => sp.get(k) && (st[k] = sp.get(k)));
    }
    const decades = [["all", "Tüm yıllar"], ["2020", "2020 – 2026"], ["2010", "2010 – 2019"], ["2000", "2000 – 2009"]];
    const uid = Math.random().toString(36).slice(2, 7);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.classList.add("arc");
    el.innerHTML = `
      <div class="arc__bar" role="search">
        <div class="arc__search">
          ${U.icon.search.replace("<svg", '<svg class="arc__icon"')}
          <label class="sr-only" for="arc-q-${uid}">Yayınlarda ara</label>
          <input id="arc-q-${uid}" type="search" name="q" placeholder="Başlık, dergi veya yazar ara…" value="${U.esc(st.q)}" data-k="q" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-controls="arc-list-${uid}">
          <button class="arc__clear" type="button" aria-label="Aramayı temizle" ${st.q ? "" : "hidden"}>${U.icon.close}</button>
          <kbd class="arc__kbd" aria-hidden="true">/</kbd>
        </div>
        ${facets.includes("year") ? `<label class="arc__field"><span class="sr-only">Yıl aralığı</span><select class="arc__select" data-k="decade">${decades.map(([v, l]) => `<option value="${v}" ${st.decade === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}
        <label class="arc__field"><span class="sr-only">Sıralama</span><select class="arc__select" data-k="sort"><option value="desc">Yeniden eskiye</option><option value="asc" ${st.sort === "asc" ? "selected" : ""}>Eskiden yeniye</option></select></label>
      </div>
      ${facets.includes("type") && types.length > 1 ? `<div class="arc__facets" role="group" aria-label="Yayın türü"><span class="arc__facets-label">Tür</span>
        <button class="chip" type="button" data-f="type" data-v="all" aria-pressed="${st.type === "all"}">Tümü <small>${pool.length}</small></button>
        ${types.map((t) => `<button class="chip" type="button" data-f="type" data-v="${t}" aria-pressed="${st.type === t}">${TYPES[t].short} <small>${pool.filter((p) => p.type === t).length}</small></button>`).join("")}
      </div>` : ""}
      ${facets.includes("topic") ? `<div class="arc__facets arc__facets--topic" role="group" aria-label="Konu"><span class="arc__facets-label">Konu</span>
        <button class="chip" type="button" data-f="topic" data-v="all" aria-pressed="${st.topic === "all"}">Tümü</button>
        ${TOPICS.map((t) => `<button class="chip" type="button" data-f="topic" data-v="${t.k}" aria-pressed="${st.topic === t.k}">${t.label} <small>${pool.filter((p) => p.topics.includes(t.k)).length}</small></button>`).join("")}
      </div>` : ""}
      <div class="arc__meta"><p class="arc__count" aria-live="polite" aria-atomic="true"></p><button class="arc__reset" type="button" hidden>Filtreleri temizle</button></div>
      <div class="arc__list" id="arc-list-${uid}"></div>
      <div class="arc__foot"></div>`;
    const $ = (sel) => el.querySelector(sel);
    const list = $(".arc__list"), countEl = $(".arc__count"), foot = $(".arc__foot"), input = $("input[data-k=q]"), clearBtn = $(".arc__clear"), resetBtn = $(".arc__reset");
    const isDirty = () => Boolean(st.q.trim()) || st.type !== "all" || st.topic !== "all" || st.decade !== "all";

    function filtered() {
      const qn = U.norm(st.q.trim());
      return pool
        .filter((p) => (st.type === "all" || p.type === st.type)
          && (st.topic === "all" || p.topics.includes(st.topic))
          && (st.decade === "all" || (p.y >= +st.decade && p.y <= +st.decade + 9))
          && (!qn || p.hay.includes(qn)))
        .sort((a, b) => (st.sort === "asc" ? a.y - b.y : b.y - a.y));
    }
    function syncControls() {
      input.value = st.q; clearBtn.hidden = !st.q; resetBtn.hidden = !isDirty();
      el.querySelectorAll("[data-f]").forEach((c) => c.setAttribute("aria-pressed", String(st[c.dataset.f] === c.dataset.v)));
      el.querySelectorAll("select[data-k]").forEach((s) => (s.value = st[s.dataset.k]));
    }
    function draw() {
      const res = filtered();
      const show = res.slice(0, st.shown);
      const qq = st.q.trim();
      countEl.textContent = qq ? `“${qq}” için ${res.length} yayın bulundu` : res.length === pool.length ? `Toplam ${res.length} yayın` : `${res.length} yayın bulundu (toplam ${pool.length})`;
      resetBtn.hidden = !isDirty();
      if (!res.length) {
        list.innerHTML = `<div class="arc__empty"><p class="arc__empty-t">Eşleşen yayın bulunamadı</p><p>Arama sözcüğünü kısaltmayı veya filtreleri kaldırmayı deneyin.</p><button type="button" class="arc__reset-inline">Filtreleri temizle</button></div>`;
        foot.innerHTML = ""; return;
      }
      if (grouped) {
        const years = [...new Set(show.map((p) => p.y))];
        list.innerHTML = years.map((y) => `<section class="arc__year" aria-label="${y}"><h4 class="arc__year-h">${y}</h4><ol class="arc__items">${show.filter((p) => p.y === y).map((p) => pubItem(p, st.q)).join("")}</ol></section>`).join("");
      } else {
        list.innerHTML = `<ol class="arc__items">${show.map((p) => pubItem(p, st.q)).join("")}</ol>`;
      }
      foot.innerHTML = res.length > st.shown ? `<button class="arc__more" type="button">Daha fazla yayın göster <span class="arc__more-n">(${Math.min(pageSize * 2, res.length - st.shown)} yayın daha)</span></button>` : "";
      if (useUrl) {
        const sp = new URLSearchParams();
        ["q", "type", "topic", "decade", "sort"].forEach((k) => st[k] && st[k] !== "all" && !(k === "sort" && st[k] === "desc") && sp.set(k, st[k]));
        history.replaceState(null, "", sp.toString() ? `?${sp}${location.hash}` : location.pathname + location.hash);
      }
    }
    // Süzgeç/seçici değişimleri görünüm geçişiyle, yazma anı ise anlık güncellenir
    const update = (fn) => {
      fn(); syncControls();
      if (document.startViewTransition && !reduce) {
        const t = document.startViewTransition(draw);
        // Hızlı art arda değişimde önceki geçiş atlanır; bu bir hata değildir, yakalanır
        [t.ready, t.finished, t.updateCallbackDone].forEach((pr) => pr.catch(() => {}));
      } else draw();
    };
    const reset = () => update(() => { Object.assign(st, { q: "", type: "all", topic: "all", decade: "all", shown: pageSize }); });

    let timer;
    input.addEventListener("input", () => {
      clearBtn.hidden = !input.value;
      clearTimeout(timer);
      timer = setTimeout(() => { st.q = input.value; st.shown = pageSize; draw(); }, 140);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (input.value) { e.preventDefault(); clearTimeout(timer); st.q = ""; st.shown = pageSize; syncControls(); draw(); }
      else input.blur();
    });
    el.addEventListener("change", (e) => { const k = e.target.dataset?.k; if (k && k !== "q") update(() => { st[k] = e.target.value; st.shown = pageSize; }); });
    el.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-f]");
      if (chip) return update(() => { st[chip.dataset.f] = chip.dataset.v; st.shown = pageSize; });
      if (e.target.closest(".arc__clear")) { clearTimeout(timer); st.q = ""; st.shown = pageSize; syncControls(); draw(); input.focus(); return; }
      if (e.target.closest(".arc__reset, .arc__reset-inline")) return reset();
      if (e.target.closest(".arc__more")) {
        const before = st.shown; st.shown += pageSize * 2; draw();
        const first = list.querySelectorAll(".pub")[before];   // odak, yeni gelen ilk kayıda taşınır (klavye kullanıcısı yerini kaybetmez)
        if (first) { first.tabIndex = -1; first.focus({ preventScroll: true }); }
      }
    });
    if (!window.__arcSlash) {
      window.__arcSlash = true;
      document.addEventListener("keydown", (e) => {
        if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest?.("input,textarea,select,[contenteditable='true']")) return;
        const inp = [...document.querySelectorAll(".arc input[data-k=q]")].find((i) => i.offsetParent !== null);
        if (!inp) return;
        e.preventDefault(); inp.focus(); inp.select();
      });
    }
    syncControls();
    draw();
  }

  /* ---------- Bileşenler ---------- */
  const R = API.renderers;

  R.bio = (el) => { el.innerHTML = CV.bio.slice(0, Number(el.dataset.limit || 99)).map((p) => `<p>${U.esc(p)}</p>`).join(""); };
  R.researchAreas = (el) => { el.innerHTML = CV.person.researchAreas.map((a) => `<li>${U.esc(a)}</li>`).join(""); };

  R.profiles = (el) => {
    const keys = el.dataset.keys ? el.dataset.keys.split(",") : null;
    const list = CV.profiles.filter((p) => (keys ? keys.includes(p.key) : true));
    el.innerHTML = list.map((p) => p.url
      ? `<li><a href="${p.url}" target="_blank" rel="noopener" class="profile-link" data-key="${p.key}"><span class="profile-link__label">${p.label}</span><span class="profile-link__id">${U.esc(p.id)}</span>${U.icon.ext}${U.newTab}</a></li>`
      : `<li><span class="profile-link profile-link--static" data-key="${p.key}"><span class="profile-link__label">${p.label}</span><span class="profile-link__id">${U.esc(p.id)}</span></span></li>`).join("");
  };

  R.education = (el) => {
    el.innerHTML = CV.education.map((e) => `<li class="edu">
      <p class="edu__when">${e.start} – ${e.end}</p>
      <h4 class="edu__degree">${U.esc(e.degree)}</h4>
      <p class="edu__where">${U.esc(e.university)} · ${U.esc(e.field)}</p>
      ${e.thesis ? `<p class="edu__thesis"><span>Tez:</span> ${U.esc(e.thesis)}</p>` : ""}
    </li>`).join("");
  };

  R.ranks = (el) => {
    el.classList.add("tl");
    el.innerHTML = CV.academicRanks.map((r, i) => `<li class="tl__item ${i === 0 ? "is-current" : ""}">
      <p class="tl__when">${r.year}</p><p class="tl__what">${U.esc(r.rank)}</p><p class="tl__where">${U.esc(r.university)} · ${U.esc(r.unit)}</p></li>`).join("");
  };

  R.rankCards = (el) => {
    el.classList.add("carousel"); el.tabIndex = 0; el.setAttribute("aria-label", "Akademik unvanlar, yatay kaydırılabilir");
    el.innerHTML = CV.academicRanks.map((r, i) => `<li class="rank-card${i === 0 ? " is-current" : ""}"><p class="rank-card__yr">${r.year}</p><h4 class="rank-card__rank">${U.esc(r.rank)}</h4><p class="rank-card__where">${U.esc(r.university)}</p><p class="rank-card__unit">${U.esc(r.unit)}</p></li>`).join("");
  };

  R.admin = (el) => {
    const v = el.dataset.variant || "timeline";
    const limit = Number(el.dataset.limit || 99);
    const items = CV.adminRoles.slice(0, limit);
    if (v === "cards") {
      el.innerHTML = items.map((r) => `<li class="role-card ${r.current ? "is-current" : ""}">
        <p class="role-card__when">${U.range(r.start, r.end, r.current)}</p>
        <h4 class="role-card__role">${U.esc(r.role)}</h4>
        <p class="role-card__unit">${U.esc(r.unit)}</p><p class="role-card__uni">${U.esc(r.university)}</p></li>`).join("");
      return;
    }
    el.classList.add("tl");
    el.innerHTML = items.map((r) => `<li class="tl__item ${r.current ? "is-current" : ""}">
      <p class="tl__when">${U.range(r.start, r.end, r.current)}</p><p class="tl__what">${U.esc(r.role)}</p>
      <p class="tl__where">${U.esc(r.university)} · ${U.esc(r.unit)}</p></li>`).join("");
  };

  R.awards = (el) => {
    el.innerHTML = CV.awards.map((a) => `<li class="award">
      <span class="award__icon">${U.icon.award}</span>
      <div><p class="award__year">${a.year}</p><h4 class="award__title">${U.esc(a.titleTr)}</h4>
      <p class="award__en" lang="en">${U.esc(a.title)}</p><p class="award__by">${U.esc(a.by)}</p></div></li>`).join("");
  };

  R.international = (el) => {
    el.innerHTML = CV.international.map((x) => `<li class="intl">
      <span class="intl__icon">${U.icon.globe}</span>
      <div><p class="intl__year">${x.year}</p><h4 class="intl__inst">${U.esc(x.institution)} <span class="muted">· ${U.esc(x.country)}</span></h4>
      <p class="intl__prog">${U.esc(x.program)}</p></div></li>`).join("");
  };

  const funderOrder = ["TÜBİTAK", "EPDK", "KOSGEB", "BAP", "Kalkınma Ajansı", "Sanayi Bakanlığı"];
  R.projects = (el) => {
    const v = el.dataset.variant || "list";
    const limit = Number(el.dataset.limit || 99);
    const withFilter = el.dataset.filter === "true";
    const all = CV.projects;
    const row = (p) => {
      const lead = p.leader ? (U.isMe(p.leader) ? `<span class="lead lead--me">Yürütücü</span>` : `<span class="lead">Yürütücü: ${U.esc(U.person(p.leader))}</span>`) : "";
      if (v === "cards") return `<li class="proj-card" data-funder="${p.funder}"><p class="proj-card__top"><span class="prog">${U.esc(p.program)}</span><span class="proj-card__yr">${U.range(p.start, p.end)}</span></p>
        <h4 class="proj-card__title">${U.esc(p.t)}</h4>${p.detail ? `<p class="proj-card__detail">${U.esc(p.detail)}</p>` : ""}${lead}</li>`;
      return `<li class="row" data-funder="${p.funder}"><p class="row__top"><span class="prog">${U.esc(p.program)}</span><span>${U.range(p.start, p.end)}</span>${lead}</p>
        <h4 class="row__title">${U.esc(p.t)}</h4>${p.detail ? `<p class="row__sub">${U.esc(p.detail)}</p>` : ""}</li>`;
    };
    if (v === "gantt") {
      // Etkileşimli proje zaman çizelgesi: kurum filtresi, sıralama, satır detayı
      const min = Math.min(...all.map((p) => p.start)), max = Math.max(...all.map((p) => p.end));
      const span = max - min + 1, years = Array.from({ length: span }, (_, i) => min + i);
      const funders = funderOrder.filter((f) => all.some((p) => p.funder === f));
      const st = { sort: "start-desc", funder: "all" };
      const dur = (p) => p.end - p.start + 1;
      const uid = Math.random().toString(36).slice(2, 7);
      el.innerHTML = `<div class="gantt-ctl">
          <div class="arc__facets" role="group" aria-label="Destekleyen kurum"><span class="arc__facets-label">Destekleyen kurum</span>
            <button class="chip" type="button" data-gf="all" aria-pressed="true">Tümü <small>${all.length}</small></button>
            ${funders.map((f) => `<button class="chip" type="button" data-gf="${f}" aria-pressed="false"><i class="gantt-key" data-funder="${f}"></i>${f} <small>${all.filter((p) => p.funder === f).length}</small></button>`).join("")}
          </div>
          <label class="gantt-sort"><span>Sıralama</span><select class="arc__select" data-gs>
            <option value="start-desc">Başlangıç yılı: yeniden eskiye</option>
            <option value="start-asc">Başlangıç yılı: eskiden yeniye</option>
            <option value="dur-desc">Süre: uzundan kısaya</option>
            <option value="funder">Destekleyen kuruma göre</option>
          </select></label>
        </div>
        <p class="gantt-count" aria-live="polite"></p>
        <div class="gantt" style="--span:${span}">
          <div class="gantt__head" aria-hidden="true"><span class="gantt__hlabel">Proje</span>
            <div class="gantt__axis">${years.map((y) => `<span>${span > 10 && (y - min) % 2 ? "" : y}</span>`).join("")}</div></div>
          <ol class="gantt__rows"></ol>
        </div>`;
      const rowsEl = el.querySelector(".gantt__rows"), countEl = el.querySelector(".gantt-count");
      const draw = () => {
        const list = all.filter((p) => st.funder === "all" || p.funder === st.funder).sort((a, b) =>
          st.sort === "start-asc" ? a.start - b.start || a.end - b.end
          : st.sort === "dur-desc" ? dur(b) - dur(a) || b.start - a.start
          : st.sort === "funder" ? funderOrder.indexOf(a.funder) - funderOrder.indexOf(b.funder) || b.start - a.start
          : b.start - a.start || b.end - a.end);
        countEl.textContent = `${list.length} proje gösteriliyor · ayrıntı için proje adına tıklayın`;
        rowsEl.innerHTML = list.slice(0, limit).map((p, i) => {
          const me = p.leader && U.isMe(p.leader);
          const id = `gd-${uid}-${i}`;
          return `<li class="gantt__row${me ? " is-lead" : ""}" data-funder="${p.funder}">
            <button class="gantt__label" type="button" aria-expanded="false" aria-controls="${id}">
              <span class="gantt__meta"><span class="gantt__prog">${U.esc(p.program)}</span><span class="gantt__yrs">${U.range(p.start, p.end)}</span>${me ? `<span class="lead lead--me">Yürütücü</span>` : ""}</span>
              <span class="gantt__title">${U.esc(p.t)}</span>
            </button>
            <div class="gantt__track" aria-hidden="true"><span class="gantt__bar" style="--s:${p.start - min + 1};--e:${p.end - min + 2}"></span></div>
            <div class="gantt__detail" id="${id}" hidden><dl>
              <div><dt>Program</dt><dd>${U.esc(p.program)}${p.detail ? ` · ${U.esc(p.detail)}` : ""}</dd></div>
              <div><dt>Dönem</dt><dd>${U.range(p.start, p.end)} (${dur(p)} yıl)</dd></div>
              <div><dt>Destekleyen</dt><dd>${U.esc(p.funder)}</dd></div>
              ${p.leader ? `<div><dt>Yürütücü</dt><dd>${U.esc(U.person(p.leader))}</dd></div>` : ""}
            </dl></div></li>`;
        }).join("");
      };
      el.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-gf]");
        if (chip) { st.funder = chip.dataset.gf; el.querySelectorAll("[data-gf]").forEach((c) => c.setAttribute("aria-pressed", c === chip)); draw(); return; }
        const btn = e.target.closest(".gantt__label");
        if (btn) { const open = btn.getAttribute("aria-expanded") !== "true"; btn.setAttribute("aria-expanded", open); el.querySelector("#" + btn.getAttribute("aria-controls")).hidden = !open; btn.closest(".gantt__row").classList.toggle("is-open", open); }
      });
      el.addEventListener("change", (e) => { if (e.target.matches("[data-gs]")) { st.sort = e.target.value; draw(); } });
      draw();
      return;
    }
    const funders = funderOrder.filter((f) => all.some((p) => p.funder === f));
    el.innerHTML = `${withFilter ? `<div class="arc__facets" role="group" aria-label="Destekleyen kurum"><span class="arc__facets-label">Destekleyen</span>
      <button class="chip" type="button" data-pf="all" aria-pressed="true">Tümü <small>${all.length}</small></button>
      ${funders.map((f) => `<button class="chip" type="button" data-pf="${f}" aria-pressed="false">${f} <small>${all.filter((p) => p.funder === f).length}</small></button>`).join("")}</div>` : ""}
      <ol class="proj-list proj-list--${v}">${all.slice(0, limit).map(row).join("")}</ol>`;
    if (withFilter) el.addEventListener("click", (e) => {
      const c = e.target.closest("[data-pf]"); if (!c) return;
      el.querySelectorAll("[data-pf]").forEach((b) => b.setAttribute("aria-pressed", b === c));
      el.querySelectorAll("[data-funder]").forEach((li) => (li.hidden = !(c.dataset.pf === "all" || li.dataset.funder === c.dataset.pf)));
    });
  };

  R.funders = (el) => {
    const data = funderOrder.map((f) => [f, CV.projects.filter((p) => p.funder === f).length]).filter(([, n]) => n);
    const max = Math.max(...data.map((d) => d[1]));
    el.innerHTML = data.map(([f, n]) => `<li class="hbar"><span class="hbar__label">${f}</span><span class="hbar__track"><span class="hbar__fill" style="--v:${(n / max) * 100}%"></span></span><span class="hbar__n">${n}</span></li>`).join("");
  };

  R.theses = (el) => {
    const v = el.dataset.variant || "list";
    const withFilter = el.dataset.filter === "true";
    const items = CV.theses;
    const st = (t) => `<span class="badge ${t.status === "Devam Ediyor" ? "badge--live" : "badge--done"}">${t.status}</span>`;
    let body;
    if (v === "table") {
      body = `<div class="table-wrap"><table class="tbl"><caption class="sr-only">Yönetilen tezler</caption><thead><tr><th scope="col">Yıl</th><th scope="col">Tez başlığı</th><th scope="col">Düzey</th><th scope="col">Üniversite</th><th scope="col">Durum</th></tr></thead>
        <tbody>${items.map((t) => `<tr data-level="${t.level}"><td class="tabular" data-label="Yıl">${t.y}</td><td data-label="Tez başlığı">${U.esc(t.t)}</td><td data-label="Düzey">${t.level}</td><td data-label="Üniversite">${U.esc(t.u)}</td><td data-label="Durum">${st(t)}</td></tr>`).join("")}</tbody></table></div>`;
    } else {
      body = `<ol class="thesis-list">${items.map((t) => `<li class="row thesis" data-level="${t.level}"><p class="row__top"><span class="prog">${t.level}</span><span>${t.y}</span>${st(t)}</p>
        <h4 class="row__title">${U.esc(t.t)}</h4><p class="row__sub">${U.esc(t.u)}</p></li>`).join("")}</ol>`;
    }
    el.innerHTML = `${withFilter ? `<div class="arc__facets" role="group" aria-label="Tez düzeyi">
      <button class="chip" type="button" data-tf="all" aria-pressed="true">Tümü <small>${items.length}</small></button>
      <button class="chip" type="button" data-tf="Doktora" aria-pressed="false">Doktora <small>${count.thesesPhd}</small></button>
      <button class="chip" type="button" data-tf="Yüksek Lisans" aria-pressed="false">Yüksek Lisans <small>${count.thesesMsc}</small></button></div>` : ""}${body}`;
    if (withFilter) el.addEventListener("click", (e) => {
      const c = e.target.closest("[data-tf]"); if (!c) return;
      el.querySelectorAll("[data-tf]").forEach((b) => b.setAttribute("aria-pressed", b === c));
      el.querySelectorAll("[data-level]").forEach((r) => (r.hidden = !(c.dataset.tf === "all" || r.dataset.level === c.dataset.tf)));
    });
  };

  R.courses = (el) => {
    const v = el.dataset.variant || "table";
    if (v === "list") {
      el.innerHTML = CV.courses.map((c) => `<li class="course"><span class="course__t">${U.esc(c.t)}</span><span class="course__m">${c.level} · ${c.hours} saat · ${c.years}</span></li>`).join("");
      return;
    }
    el.innerHTML = `<div class="table-wrap"><table class="tbl"><caption class="sr-only">Verdiği dersler</caption><thead><tr><th scope="col">Ders</th><th scope="col">Düzey</th><th scope="col">Dil</th><th scope="col">Saat</th><th scope="col">Dönem</th></tr></thead>
      <tbody>${CV.courses.map((c) => `<tr><td data-label="Ders">${U.esc(c.t)}</td><td data-label="Düzey">${c.level}</td><td data-label="Dil">${c.lang}</td><td class="tabular" data-label="Saat">${c.hours}</td><td class="tabular" data-label="Dönem">${c.years}</td></tr>`).join("")}</tbody></table></div>`;
  };

  R.editorships = (el) => {
    const j = CV.editorships.filter((e) => e.kind === "journal");
    const a = CV.editorships.filter((e) => e.kind === "article");
    const li = (e) => `<li class="row"><p class="row__top"><span>${e.y}</span><span class="badge">${U.esc(e.index)}</span></p><h4 class="row__title">${U.esc(e.t)}</h4><p class="row__sub">${U.esc(e.publisher)}</p></li>`;
    el.innerHTML = `<div class="ed-group"><h4 class="ed-group__h">Dergi ve kitap editörlükleri <small>${j.length}</small></h4><ol>${j.map(li).join("")}</ol></div>
      <div class="ed-group"><h4 class="ed-group__h">Makale editörlükleri (SCI-Expanded) <small>${a.length}</small></h4><ol>${a.map(li).join("")}</ol></div>`;
  };

  R.selectedPubs = (el) => {
    const n = Number(el.dataset.limit || 6);
    const prefixes = ["10.1016", "10.1049", "10.1002", "10.3390", "10.1155", "10.1007", "10.1177"];
    const pick = pubs.filter((p) => p.type === "intl" && p.doi && prefixes.some((x) => p.doi.startsWith(x))).slice(0, n);
    el.innerHTML = pick.map((p) => pubItem(p, "", { maxAuthors: 4 })).join("");
  };

  R.recentPubs = (el) => {
    const n = Number(el.dataset.limit || 5);
    el.innerHTML = pubs.filter((p) => p.type !== "conf").slice(0, n).map((p) => pubItem(p, "", { maxAuthors: 4 })).join("");
  };

  R.topics = (el) => {
    const sorted = [...TOPICS].sort((a, b) => b.count - a.count);
    el.innerHTML = sorted.map((t) => `<li class="topic" data-topic="${t.k}"><span class="topic__n">${t.count}</span><span class="topic__label">${t.label}</span>
      <span class="topic__sample">${U.esc((pubs.find((p) => p.topics.includes(t.k)) || {}).t || "")}</span></li>`).join("");
  };

  R.yearChart = (el) => {
    const from = Number(el.dataset.from || count.firstYear), to = count.lastYear;
    const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
    const types = ["intl", "natl", "conf", "book"];
    const data = years.map((y) => ({ y, v: types.map((t) => pubs.filter((p) => p.y === y && p.type === t).length) }));
    const max = Math.max(...data.map((d) => d.v.reduce((a, b) => a + b, 0)));
    el.innerHTML = `<div class="ychart" role="img" aria-label="Yıllara göre yayın sayısı, ${from}–${to}">
      <div class="ychart__plot" style="--n:${years.length}">${data.map((d) => `<div class="ychart__col" title="${d.y}: ${d.v.reduce((a, b) => a + b, 0)} yayın">
        ${d.v.map((v, i) => (v ? `<span class="ychart__seg ychart__seg--${types[i]}" style="--h:${(v / max) * 100}%"></span>` : "")).join("")}</div>`).join("")}</div>
      <div class="ychart__axis" aria-hidden="true"><span>${from}</span><span>${Math.round((from + to) / 2)}</span><span>${to}</span></div>
      <ul class="ychart__legend">${types.map((t) => `<li><i class="ychart__key ychart__seg--${t}"></i>${TYPES[t].label}</li>`).join("")}</ul></div>
      <div class="sr-only"><table><caption>Yıllara göre yayın sayısı</caption><tr><th>Yıl</th>${types.map((t) => `<th>${TYPES[t].label}</th>`).join("")}</tr>${data.map((d) => `<tr><td>${d.y}</td>${d.v.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</table></div>`;
  };

  const hbar = (label, v, max, mod = "") => `<div class="hbar"><span class="hbar__label">${U.esc(label)}</span><span class="hbar__track"><span class="hbar__fill ${mod}" style="--w:${v ? (v / max) * 100 : 0}%"></span></span><span class="hbar__v">${v == null ? "—" : U.num(v)}</span></div>`;

  R.metricBars = (el) => {
    const fields = [["Atıf sayısı", "citations"], ["h-indeks", "hIndex"]];
    const sources = [["scopus", "Scopus"], ["scholar", "Google Scholar"]];
    el.innerHTML = fields.map(([title, f]) => {
      const vals = sources.map(([k, l]) => ({ l, v: CV.metrics[k]?.[f] }));
      const max = Math.max(1, ...vals.map((x) => x.v || 0));
      return `<div class="hbar-group"><h4 class="hbar-group__h">${title}</h4>${vals.map((x) => hbar(x.l, x.v, max)).join("")}</div>`;
    }).join("");
  };

  R.typeBars = (el) => {
    const types = ["intl", "natl", "conf", "book"];
    const rows = types.map((t) => ({ t, v: pubs.filter((p) => p.type === t).length }));
    const max = Math.max(1, ...rows.map((r) => r.v));
    el.innerHTML = rows.map((r) => hbar(TYPES[r.t].label, r.v, max, `hbar__fill--${r.t}`)).join("");
  };

  /* Ortak alt bilgi (footer) — data-links="#id:Etiket,#id2:Etiket2" */
  R.siteFooter = (el) => {
    const links = (el.dataset.links || "").split(",").map((x) => x.trim()).filter(Boolean).map((x) => x.split(":"));
    const prof = CV.profiles.filter((p) => p.url);
    el.classList.add("sf");
    el.innerHTML = `<div class="wrap sf__grid">
      <div class="sf__brand">
        <span class="sf__logo"><img src="${el.dataset.logo || BASE + "img/logo-128.png"}" alt="Samsun Üniversitesi logosu" width="334" height="339"></span>
        <p class="sf__name">Prof. Dr. ${U.esc(CV.person.name)}</p>
        <p>${U.esc(CV.person.university)} ${U.esc(CV.person.currentRole)}</p>
        <p class="sf__muted">${U.esc(CV.person.faculty)}<br>${U.esc(CV.person.department)}</p>
      </div>
      <nav class="sf__col" aria-label="Alt menü"><h2 class="sf__h">Sayfa</h2>${links.map(([h, t]) => `<a href="${h}">${U.esc(t)}</a>`).join("")}</nav>
      <div class="sf__col"><h2 class="sf__h">Akademik Profiller</h2>${prof.map((p) => `<a href="${p.url}" target="_blank" rel="noopener">${U.esc(p.label)}${U.newTab}</a>`).join("")}</div>
      <div class="sf__col"><h2 class="sf__h">İletişim</h2>
        <a href="mailto:${CV.person.email}">${U.esc(CV.person.email)}</a>
        <a href="https://samsun.edu.tr/" target="_blank" rel="noopener">samsun.edu.tr${U.newTab}</a></div>
    </div>
    <div class="sf__bottom"><div class="wrap sf__bottom-in"><span>© ${nowYear} Prof. Dr. ${U.esc(CV.person.name)}. Tüm hakları saklıdır.</span><span>${U.esc(CV.person.university)}</span></div></div>`;
  };

  R.archive = archive;

  function render(scope = document) {
    scope.querySelectorAll("[data-render]").forEach((el) => {
      const fn = R[el.dataset.render];
      if (fn) fn(el); else console.warn("Bilinmeyen bileşen:", el.dataset.render);
    });
    bind(scope);
  }
  API.render = render;

  /* ---------- Gezinme ve sayfa davranışları ---------- */
  function navigation() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById(toggle?.getAttribute("aria-controls") || "");
    if (toggle && menu) {
      const set = (open) => { toggle.setAttribute("aria-expanded", open); menu.classList.toggle("is-open", open); document.body.classList.toggle("menu-open", open); };
      toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
      menu.addEventListener("click", (e) => e.target.closest("a") && set(false));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { set(false); toggle.focus(); } });
      document.addEventListener("click", (e) => { if (toggle.getAttribute("aria-expanded") === "true" && !menu.contains(e.target) && !toggle.contains(e.target)) set(false); });
      matchMedia("(min-width: 901px)").addEventListener("change", () => set(false));
    }
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 24);
      addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
    // Scrollspy
    const links = [...document.querySelectorAll('[data-spy] a[href^="#"]')];
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    if (map.size) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { links.forEach((l) => l.removeAttribute("aria-current")); map.get(en.target.id)?.setAttribute("aria-current", "true"); }
      }), { rootMargin: "-45% 0px -50% 0px" });
      map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
    }
    // Reveal
    const rv = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io2 = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); io2.unobserve(x.target); } }), { threshold: 0.08 });
      rv.forEach((r) => io2.observe(r));
    } else rv.forEach((r) => r.classList.add("is-in"));
    // Yukarı çık
    const top = document.createElement("a");
    top.href = "#top"; top.className = "to-top"; top.setAttribute("aria-label", "Sayfanın başına dön"); top.innerHTML = U.icon.up;
    if (window.self === window.top) document.body.append(top); // vitrin önizlemesinde (iframe) gösterilmez
    addEventListener("scroll", () => top.classList.toggle("is-visible", scrollY > 900), { passive: true });
    // Yıl
    document.querySelectorAll("[data-year]").forEach((y) => (y.textContent = nowYear));
  }

  /* ---------- Sunum için şablon değiştirici ---------- */
  const CONCEPTS = [1, 2, 3, 4, 5, 6].map((n) => [`sablon-${n}`, `Şablon ${n}`]);
  function switcher() {
    const cur = document.body.dataset.concept;
    if (window.self !== window.top || !cur || document.body.dataset.noSwitch !== undefined) return;
    const nav = document.createElement("nav");
    nav.className = "concept-switch no-print"; nav.setAttribute("aria-label", "Tasarım şablonları");
    nav.innerHTML = `<a href="../../index.html" title="Tüm şablonlar">☰</a>` + CONCEPTS.map(([slug, name], i) =>
      `<a href="../${slug}/index.html" ${slug === cur ? 'aria-current="page"' : ""} title="${name}"><span class="cs-name">${name}</span><span class="cs-num">${i + 1}</span></a>`).join("");
    document.body.append(nav);
  }

  /* ---------- Erişilebilirlik ve SEO iyileştirmeleri ---------- */
  // Başlık düzeyleri atlamasın: görsel boyut korunur, yalnızca erişilebilirlik ağacı düzeltilir
  function normalizeHeadings() {
    const stack = [];
    document.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach((h) => {
      if (h.closest(".sr-only,[hidden]")) return;
      const nat = Number(h.tagName[1]);
      while (stack.length && stack[stack.length - 1].nat >= nat) stack.pop();
      const eff = stack.length ? stack[stack.length - 1].eff + 1 : nat;
      stack.push({ nat, eff });
      if (eff !== nat) h.setAttribute("aria-level", eff); else h.removeAttribute("aria-level");
    });
  }
  function structuredData() {
    if (document.querySelector('script[type="application/ld+json"]')) return;
    const uniq = (a) => [...new Set(a)];
    const ld = {
      "@context": "https://schema.org", "@type": "Person",
      name: CV.person.name, honorificPrefix: CV.person.title, jobTitle: CV.person.currentRole,
      email: "mailto:" + CV.person.email,
      image: BASE + "img/portre.jpg",
      worksFor: { "@type": "CollegeOrUniversity", name: CV.person.university, url: "https://samsun.edu.tr/" },
      alumniOf: uniq(CV.education.map((e) => e.university)).map((n) => ({ "@type": "CollegeOrUniversity", name: n })),
      knowsAbout: CV.person.researchAreas,
      sameAs: CV.profiles.filter((p) => p.url).map((p) => p.url)
    };
    const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld);
    document.head.append(sc);
  }
  function enhance() {
    const main = document.getElementById("icerik");
    if (main) main.tabIndex = -1;                     // "İçeriğe geç" bağlantısı odağı gerçekten taşır
    normalizeHeadings();
    structuredData();
    if (window.self === window.top && !document.querySelector(".progress")) {
      const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
      document.body.prepend(bar);                     // okuma ilerleme çubuğu (CSS scroll-driven animation)
    }
  }

  function init() { render(); navigation(); switcher(); enhance(); }
  // Betikler <body> sonunda yüklendiği için DOM hazırdır; hemen çalıştırılır ki
  // şablona özel küçük betikler oluşturulmuş bileşenleri bulabilsin.
  init();

  const METRICS_LIVE = "https://avesis.samsun.edu.tr/ertugrul.cam/basarilar";
  const METRICS_FILE = "assets/data/metrics.json";
  const METRIC_LABELS = {
    "Yayın": ["totals", "publications"],
    "Yayın (WoS)": ["wos", "publications"],
    "Yayın (Scopus)": ["scopus", "publications"],
    "Atıf (Scopus)": ["scopus", "citations"],
    "H-İndeks (Scopus)": ["scopus", "hIndex"],
    "Atıf (Scholar)": ["scholar", "citations"],
    "H-İndeks (Scholar)": ["scholar", "hIndex"],
    "Atıf (TrDizin)": ["trdizin", "citations"],
    "H-İndeks (TrDizin)": ["trdizin", "hIndex"],
    "Atıf (Diğer Toplam)": ["other", "citations"],
    "Proje": ["totals", "projects"],
    "Tez Danışmanlığı": ["totals", "theses"],
    "Açık Erişim": ["totals", "openAccess"]
  };

  function parseLive(html) {
    const tokens = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, "|").split("|").map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean);
    const out = {};
    tokens.forEach((tok, i) => {
      const target = METRIC_LABELS[tok];
      const raw = tokens[i + 1];
      if (!target || !/^[\d.]+$/.test(raw || "")) return;
      const [group, field] = target;
      (out[group] = out[group] || {})[field] = Number(raw.replace(/\./g, ""));
    });
    return out.scopus?.citations !== undefined && out.scholar?.citations !== undefined ? out : null;
  }

  async function fetchWithTimeout(url, ms) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ms);
    try { return await fetch(url, { signal: ctl.signal }); } finally { clearTimeout(timer); }
  }

  async function loadMetrics() {
    let data = null;
    try {
      const res = await fetchWithTimeout(METRICS_LIVE, 4000);
      if (res.ok) data = parseLive(await res.text());
    } catch (_) { data = null; }
    if (!data) {
      try {
        const res = await fetchWithTimeout(METRICS_FILE, 4000);
        if (res.ok) data = await res.json();
      } catch (_) { data = null; }
    }
    for (const key of Object.keys(data || {})) {
      CV.metrics[key] = Object.assign(CV.metrics[key] || {}, data[key]);
    }
    document.querySelectorAll('[data-render="metricBars"]').forEach(R.metricBars);
    document.querySelectorAll('[data-bind^="metrics."]').forEach((el) => {
      if (resolve(el.dataset.bind) === undefined) el.textContent = "—";
    });
    bind();
  }
  loadMetrics();
})();
