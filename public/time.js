// "How long do you have?" shows names only (10 seconds), a line on each (1 minute) or every job opened (5 minutes).
// The rules for what 10 seconds hides are in site.css.
(() => {
  const root = document.documentElement;
  const rows = [...document.querySelectorAll(".row")];
  const choices = document.getElementById("time");

  function show(time) {
    root.dataset.time = time;
    for (const row of rows) row.open = time === "300";
  }

  choices.addEventListener("change", (e) => {
    const time = e.target.value;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return show(time);
    root.classList.add("all-at-once"); // one cross-fade instead of nine rows sliding open
    document.startViewTransition(() => show(time)).finished.finally(() => root.classList.remove("all-at-once"));
  });

  // Browsers bring back the last choice after a reload or the Back button.
  const kept = choices.querySelector(":checked").value;
  if (kept !== "60") show(kept);

  // A link to a job, such as /#bharatpe, opens it.
  const open = () => { const row = document.getElementById(location.hash.slice(1)); if (row?.matches(".row")) row.open = true; };
  addEventListener("hashchange", open);
  open();
})();
