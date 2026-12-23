// The payments picture: 579 squares a second (50 million a day) crossing five banks.
// Take a bank down and its payments move to the banks still up; with none up, they wait and then catch up.
// Green squares went straight through. Dark ones were moved from a bank that went down. Colours come from site.css.
(() => {
  const RATE = 50e6 / 86400; // payments per second
  const CROSSING = 2.6; // seconds from one side to the other
  const MOVE = 0.35; // seconds to change lanes

  const canvas = document.getElementById("flow");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  const lanes = [...document.querySelectorAll(".lane")];
  const up = lanes.map(() => true);
  const out = Object.fromEntries([...document.querySelectorAll("[data-n]")].map((el) => [el.dataset.n, el]));
  const say = document.getElementById("say");
  const pause = document.getElementById("pause");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const count = { settled: 0, moved: 0, waiting: 0 };

  let payments = []; // { x: 0..1, row: 0..1, speed, lane, from, move: 0..1 }
  let due = 0;
  let playing = !calm.matches;
  let visible = true;
  let last = 0;
  let width = 0, height = 0, tops = [], tall = 0, green = "", dark = "";

  const open = () => up.flatMap((ok, i) => (ok ? [i] : []));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  function resize() {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    tops = lanes.map((lane) => lane.offsetTop);
    tall = lanes[0].offsetHeight;
    colours();
  }

  function colours() {
    const css = getComputedStyle(document.documentElement);
    green = css.getPropertyValue("--run");
    dark = css.getPropertyValue("--ink");
    draw();
  }

  function step(dt) {
    const banks = open();
    due += RATE * dt;
    if (banks.length) {
      const extra = Math.min(count.waiting, Math.ceil(RATE * dt * 1.5)); // the queue drains faster than it filled
      count.waiting -= extra;
      due += extra;
    }
    for (; due >= 1; due--) {
      if (!banks.length) count.waiting++;
      else {
        const lane = pick(banks);
        payments.push({ x: 0, row: Math.random(), speed: (0.85 + Math.random() * 0.3) / CROSSING, lane, from: lane, move: 1 });
      }
    }
    payments = payments.filter((p) => {
      if (!up[p.lane]) {
        if (!banks.length) { count.waiting++; return false; }
        p.from = p.lane;
        p.lane = pick(banks);
        p.move = 0;
        p.moved = true;
        count.moved++;
      }
      p.move = Math.min(1, p.move + dt / MOVE);
      p.x += p.speed * dt;
      if (p.x < 1) return true;
      count.settled++;
      return false;
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const size = 3, pad = 7;
    const rows = Math.floor((tall - pad * 2 + size) / (size * 2)); // squares sit on a grid, like the cells of a QR code
    for (const p of payments) {
      const y = (n) => tops[n] + pad + Math.floor(p.row * rows) * size * 2;
      const ease = p.move * p.move * (3 - 2 * p.move);
      ctx.fillStyle = p.moved ? dark : green;
      ctx.fillRect(pad + p.x * (width - pad * 2 - size), y(p.from) + (y(p.lane) - y(p.from)) * ease, size, size);
    }
    for (const n in out) out[n].textContent = count[n].toLocaleString("en-IN");
  }

  function frame(now) {
    if (!playing || !visible) return;
    step(Math.min((now - last) / 1000, 0.05));
    last = now;
    draw();
    requestAnimationFrame(frame);
  }
  function start() { last = performance.now(); requestAnimationFrame(frame); }
  function skip(seconds) { for (let t = 0; t < seconds; t += 0.02) step(0.02); draw(); }

  lanes.forEach((lane, i) => {
    const button = lane.querySelector("button");
    button.hidden = false;
    button.addEventListener("click", () => {
      up[i] = !up[i];
      lane.classList.toggle("down", !up[i]);
      button.querySelector("span").textContent = up[i] ? "Take down" : "Bring back";
      const left = open().length;
      say.textContent = up[i] ? `Bank ${i + 1} is back.`
        : left ? `Bank ${i + 1} is down. Its payments moved to the ${left === 1 ? "one bank" : left + " banks"} still up.`
        : "Every bank is down. Payments are waiting.";
      if (!playing) skip(MOVE + 0.1);
    });
  });

  pause.addEventListener("click", () => {
    playing = !playing;
    pause.textContent = playing ? "Pause" : "Play";
    if (playing) start();
  });
  pause.textContent = playing ? "Pause" : "Play";
  document.getElementById("readout").hidden = false;

  new ResizeObserver(resize).observe(canvas);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", colours);
  new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting;
    if (visible && !was && playing) start();
  }).observe(canvas);

  resize();
  if (playing) start();
  else skip(CROSSING); // a still picture, already full
})();
