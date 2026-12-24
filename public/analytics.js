// Counts visits and the few clicks that matter: resume, contact, products, source code, jobs opened,
// how long people say they have, the payments demo, and the sections reached.
// Google Analytics is the property the old site used, so its history carries on. No ads, no ad cookies.
// Open the site once as /?me on each of your own devices and it stops counting you there.
(() => {
  const ID = "G-WJR799DQGP";
  const ASK_FIRST = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

  let mine = false;
  try {
    if (new URLSearchParams(location.search).has("me")) localStorage.setItem("me", "1");
    mine = localStorage.getItem("me") === "1";
  } catch {} // storage is blocked: count the visit

  window.va ||= function () { (window.vaq ||= []).push(arguments); };
  window.si ||= function () { (window.siq ||= []).push(arguments); };
  if (mine) { va("beforeSend", () => null); si("beforeSend", () => null); }

  const test = /^(localhost|127\.)|-sanjay-nainwals-projects\.vercel\.app$/.test(location.hostname);
  if (mine || test || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  window.dataLayer ||= [];
  function gtag() { dataLayer.push(arguments); }
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("consent", "default", { analytics_storage: "denied", region: ASK_FIRST }); // no cookies where the law wants a yes first
  gtag("js", new Date());
  gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const place = (el) => el.closest("section[id], article[id], details[id], li[id]")?.id || (el.closest("header.top") ? "menu" : "page");
  const PRODUCTS = { "pocketops-web.vercel.app": "PocketOps", "keyralo.vercel.app": "Keyralo", "getrevel.vercel.app": "Revel", "ascendjobs.vercel.app": "Ascend" };

  addEventListener("click", (e) => {
    const el = e.target.closest("a, .lane button, summary");
    if (!el) return;
    if (el.matches("summary")) { if (!el.parentElement.open) gtag("event", "job_open", { job: el.parentElement.id }); return; }
    const from = place(el);
    if (el.matches("button")) return once("demo_play", {});
    if (el.dataset.event) gtag("event", el.dataset.event, { from });
    if (el.protocol === "mailto:") gtag("event", "contact_click", { method: "email", from });
    else if (el.hostname.endsWith("linkedin.com")) gtag("event", "contact_click", { method: "linkedin", from });
    else if (el.pathname === "/resume.pdf") gtag("event", "resume_open", { from });
    else if (el.hostname === "github.com") gtag("event", "source_open", { repo: el.pathname.split("/")[2] || "profile", from });
    else if (PRODUCTS[el.hostname]) gtag("event", "product_open", { product: PRODUCTS[el.hostname], from });
    else if (el.pathname === "/ascend" && location.pathname !== "/ascend") gtag("event", "product_open", { product: "Ascend", from });
  });

  document.getElementById("time")?.addEventListener("change", (e) => gtag("event", "time_choice", { seconds: e.target.value }));

  const seen = new Set();
  function once(name, data) {
    const key = name + (data.section || "");
    if (!seen.has(key)) { seen.add(key); gtag("event", name, data); }
  }
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) once("section_view", { section: e.target.id });
  }, { rootMargin: "-50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => watch.observe(s));

  // Google's script is large, so it waits until the page is ready.
  const load = () => setTimeout(() => {
    const s = document.createElement("script");
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    s.async = true;
    document.head.append(s);
  }, 1500);
  if (document.readyState === "complete") load(); else addEventListener("load", load);
})();
