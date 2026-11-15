// Home page.
(() => {
  "use strict";

  const { data, $, clamp, smooth, make, picture, chrome, reveals, facts, reducedMotion } = window.SereinShared;
  const houses = data.houses;
  const LAST = houses.length - 1;

  chrome();
  $("openingMark").textContent = data.brand;
  $("openingMarkSoft").textContent = data.brand;
  $("openingLine").textContent = data.line;

  /* ================= Opening ================= */

  // The picture starts as a small card; adding this class lets it grow.
  picture($("openingPic"), `${houses[0].id}-1`);
  window.requestAnimationFrame(() => document.body.classList.add("is-loaded"));

  /* ================= Statement ================= */

  data.principles.forEach((p) => {
    const li = make("li");
    li.append(make("h3", "", p.title), make("p", "", p.text));
    $("principles").append(li);
  });

  const statementText = $("statementText");
  const words = data.statement.split(" ").map((word) => {
    const span = make("span", "w", word);
    statementText.append(span, document.createTextNode(" "));
    return span;
  });
  let litCount = -1;

  /* ================= Slideshow ================= */

  const show = $("show");
  show.style.setProperty("--n", houses.length);
  $("showTotal").textContent = ` / ${String(houses.length).padStart(2, "0")}`;

  const slides = houses.map((house) => {
    const el = make("div", "slide");
    picture(el, `${house.id}-1`);
    $("showSlides").append(el);
    return el;
  });

  const caption = $("showCaption");
  let shownHouse = -1;
  let captionTimer = 0;

  function fillCaption(index) {
    const house = houses[index];
    $("showPlace").textContent = house.place;
    $("showName").textContent = house.name;
    $("showLink").href = `house.html?id=${house.id}`;
    $("showCount").textContent = String(index + 1).padStart(2, "0");
  }

  function setHouse(index) {
    if (index === shownHouse) return;
    const first = shownHouse === -1;
    shownHouse = index;
    window.clearTimeout(captionTimer);
    if (first || reducedMotion) {
      caption.classList.remove("is-swapping");
      fillCaption(index);
      return;
    }
    caption.classList.add("is-swapping");
    captionTimer = window.setTimeout(() => {
      fillCaption(index);
      caption.classList.remove("is-swapping");
    }, 240);
  }

  // position: 0 = first house, LAST = last; in between, one is fading into the next.
  function drawShow(position) {
    const from = Math.min(Math.floor(position), LAST);
    const t = position - from;
    slides.forEach((el, i) => {
      const o = i === from ? 1 : i === from + 1 ? smooth(clamp((t - 0.2) / 0.6, 0, 1)) : 0;
      el.style.setProperty("--o", o.toFixed(3));
      el.style.visibility = o === 0 ? "hidden" : "visible";
      // each picture eases in from slightly enlarged, and keeps drifting while shown
      el.style.setProperty("--s", (1.07 - 0.05 * clamp(position - i + 1, 0, 2)).toFixed(4));
    });
    $("showLine").style.transform = `scaleX(${(position / LAST).toFixed(4)})`;
    setHouse(Math.round(position));
  }

  /* ================= Pictures that slide in ================= */

  // Everything that slides in from the side as it comes up the screen. "box"
  // is measured and stays still; what is inside it is moved by CSS, using the
  // --p (0 to 1) and --drift (pixels) values set on the box. measure() works
  // out where each should be, and draw() glides it there.
  const movers = [];
  const mover = (box, drift) => movers.push({ box, drift, p: 0, d: 0, pTarget: 0, dTarget: 0, away: true, pText: "", dText: "" });

  // Details: one upright picture per house, each drifting at its own speed.
  const DRIFT = [-30, 36, -18, 28, -38];
  houses.forEach((house, i) => {
    const fig = make("figure", "shard");
    const inner = make("div", "shard-move");
    const link = make("a");
    link.href = `house.html?id=${house.id}`;
    link.setAttribute("aria-label", `${house.name}: a detail of the house`);
    picture(link, `${house.id}-3`);
    inner.append(link, make("figcaption", "", house.name));
    fig.append(inner);
    $("collage").append(fig);
    mover(fig, DRIFT[i % DRIFT.length]);
  });

  // House by house: the room picture arrives from the left, then the right, in turn.
  houses.forEach((house, i) => {
    const row = make("article", `feature${i % 2 ? " is-flip" : ""}`);
    const pic = make("a", "feature-pic");
    pic.href = `house.html?id=${house.id}`;
    pic.setAttribute("aria-label", `${house.name}: a room inside`);
    picture(pic, `${house.id}-2`);

    const words = make("div", "feature-words");
    const list = make("dl", "feature-facts");
    [["Size", house.area], ["Bedrooms", house.beds], ["Altitude", house.altitude]].forEach(([label, value]) => {
      const cell = make("div");
      cell.append(make("dt", "", label), make("dd", "", String(value)));
      list.append(cell);
    });
    const view = make("a", "btn", "View the house");
    view.href = `house.html?id=${house.id}`;
    words.append(make("p", "feature-place", house.place), make("h3", "", house.name), make("p", "feature-line", house.line), list, view);

    row.append(pic, words);
    $("featureList").append(row);
    mover(row, 0);
  });

  /* ================= The houses row ================= */

  const row = $("houses");
  const rowViewport = $("rowViewport");
  const rowTrack = $("rowTrack");

  houses.forEach((house) => {
    const li = make("li");
    const card = make("a", "house-card");
    card.href = `house.html?id=${house.id}`;
    const shot = make("div");
    picture(shot, `${house.id}-1`);
    card.append(shot, make("h3", "", house.name), make("p", "", `${house.place}. ${facts(house)}`));
    li.append(card);
    rowTrack.append(li);
  });

  // Pinned sideways scroll on larger screens; a plain swipe strip otherwise.
  const pinQuery = window.matchMedia("(min-width: 861px) and (prefers-reduced-motion: no-preference)");
  let pinned = false;
  let travel = 0;

  function layoutRow() {
    pinned = pinQuery.matches;
    row.classList.toggle("is-strip", !pinned);
    if (!pinned) {
      row.style.height = "";
      rowTrack.style.transform = "";
      return;
    }
    travel = Math.max(0, rowTrack.scrollWidth - rowViewport.clientWidth);
    row.style.height = `${window.innerHeight + travel}px`;
  }

  /* ================= How it works ================= */

  data.steps.forEach((step, i) => {
    const li = make("li");
    li.dataset.reveal = "";
    li.style.setProperty("--i", i);
    li.append(make("span", "num", String(i + 1)), make("h3", "", step.title), make("p", "", step.text));
    $("steps").append(li);
  });

  /* ================= Enquiry form ================= */

  const houseSelect = $("fHouse");
  houses.forEach((house) => {
    const option = make("option", "", house.name);
    option.value = house.id;
    houseSelect.append(option);
  });
  // A house page links here with ?house=<id> so the right house is already chosen.
  const asked = new URLSearchParams(window.location.search).get("house");
  if (houses.some((h) => h.id === asked)) houseSelect.value = asked;

  const form = $("enquireForm");
  const status = $("formStatus");
  const required = [
    { input: $("fName"), error: $("fNameErr"), check: (v) => (v ? "" : "Enter your name.") },
    { input: $("fEmail"), error: $("fEmailErr"), check: (v) => (!v ? "Enter your email address." : /^\S+@\S+\.\S+$/.test(v) ? "" : "Enter an email address like name@example.com.") },
  ];

  required.forEach(({ input, error, check }) => {
    input.addEventListener("input", () => {
      if (check(input.value.trim())) return;
      input.setAttribute("aria-invalid", "false");
      error.textContent = "";
    });
  });

  // There is no server behind this page: the enquiry opens the visitor's own
  // email app with the message written out.
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    let firstInvalid = null;
    required.forEach(({ input, error, check }) => {
      const problem = check(input.value.trim());
      input.setAttribute("aria-invalid", String(Boolean(problem)));
      error.textContent = problem;
      if (problem && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    const fields = new FormData(form);
    const house = houses.find((h) => h.id === fields.get("house"));
    const lines = [
      `Name: ${fields.get("name").trim()}`,
      `Email: ${fields.get("email").trim()}`,
      `House: ${house ? house.name : "Not sure yet"}`,
    ];
    if (fields.get("note").trim()) lines.push("", fields.get("note").trim());
    status.textContent = "Your email app should now open with the enquiry written out. Press send there to finish.";
    window.location.href = `mailto:${data.email}?subject=${encodeURIComponent(`Enquiry: ${house ? house.name : data.brand}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
  });

  /* ================= Scroll ================= */

  const bar = $("bar");
  const opening = $("top");
  // Nothing on the page is tied straight to the scroll position, because a
  // mouse wheel moves the page in steps. Each thing has a place it should be
  // (set in measure) and glides towards it a little every frame (in draw).
  const GLIDE_MS = 110;  // how quickly the slideshow and the row catch up with the scroll position
  const SLIDE_MS = 190;  // the sliding pictures trail a little further behind
  const STRETCH = 0.9;   // screens of scrolling per change of house; matches .show in styles.css
  let target = 0;
  let shown = 0;
  let drawnShow = -1;
  let rowTarget = 0;
  let rowShown = 0;
  let drawnRow = -1;
  let raf = 0;
  let lastFrame = 0;

  // Reads the page and works out where everything should be. All the reading
  // is done first, so the browser only has to lay the page out once.
  function measure() {
    const vh = window.innerHeight;
    const showBox = show.getBoundingClientRect();
    const openingBottom = opening.getBoundingClientRect().bottom;
    const textBox = reducedMotion ? null : statementText.getBoundingClientRect();
    const rowTop = pinned ? row.getBoundingClientRect().top : 0;

    // Sliding pictures: each has arrived by the time its top edge is about
    // half way up the screen, and keeps drifting slightly after that.
    if (!reducedMotion) {
      movers.forEach((m) => {
        const box = m.box.getBoundingClientRect();
        m.pTarget = smooth(clamp((vh * 0.96 - box.top) / (vh * 0.5), 0, 1));
        m.dTarget = m.drift ? clamp((box.top + box.height / 2 - vh / 2) / vh, -1, 1) * m.drift : 0;
        m.away = box.bottom < 0 || box.top > vh;
      });
    }

    target = clamp(-showBox.top / (STRETCH * vh), 0, LAST);
    rowTarget = pinned && travel ? clamp(-rowTop / travel, 0, 1) * travel : 0;

    // The header is light over the two full-screen pictures and dark over the page.
    const overShow = showBox.top < 60 && showBox.bottom > 70;
    bar.classList.toggle("on-page", !(openingBottom > 70 || overShow));

    // Statement: lit from when it enters the lower part of the screen until it nears the middle.
    if (textBox) {
      const done = clamp((vh * 0.82 - textBox.top) / (textBox.height + vh * 0.3), 0, 1);
      const count = Math.round(done * words.length);
      if (count !== litCount) {
        litCount = count;
        words.forEach((w, i) => w.classList.toggle("is-lit", i < count));
      }
    }
  }

  // Moves everything part of the way to where it should be. "elapsed" is the
  // time since the last frame; Infinity means go straight there. Returns true
  // while something is still on its way.
  function draw(elapsed) {
    const glide = (from, to, ms, close) => {
      const next = from + (to - from) * (1 - Math.exp(-elapsed / ms));
      return Math.abs(to - next) < close ? to : next;
    };
    let moving = false;

    shown = glide(shown, target, GLIDE_MS, 0.0008);
    if (shown !== drawnShow) {
      drawnShow = shown;
      drawShow(shown);
    }
    if (shown !== target) moving = true;

    if (pinned) {
      rowShown = glide(rowShown, rowTarget, GLIDE_MS, 0.3);
      if (rowShown !== drawnRow) {
        drawnRow = rowShown;
        rowTrack.style.transform = `translate3d(${(-rowShown).toFixed(1)}px, 0, 0)`;
      }
      if (rowShown !== rowTarget) moving = true;
    } else {
      rowShown = 0;
      drawnRow = -1;
    }

    if (!reducedMotion) {
      movers.forEach((m) => {
        // Off screen there is nothing to see, so it goes straight to its place.
        m.p = m.away ? m.pTarget : glide(m.p, m.pTarget, SLIDE_MS, 0.002);
        m.d = m.away ? m.dTarget : glide(m.d, m.dTarget, SLIDE_MS, 0.2);
        const pText = m.p.toFixed(3);
        if (pText !== m.pText) {
          m.pText = pText;
          m.box.style.setProperty("--p", pText);
        }
        const dText = m.d.toFixed(1);
        if (m.drift && dText !== m.dText) {
          m.dText = dText;
          m.box.style.setProperty("--drift", dText);
        }
        if (m.p !== m.pTarget || m.d !== m.dTarget) moving = true;
      });
    }

    return moving;
  }

  function frame(now) {
    const elapsed = reducedMotion ? Infinity : lastFrame ? Math.min(now - lastFrame, 50) : 16;
    lastFrame = now;
    if (draw(elapsed)) {
      raf = requestAnimationFrame(frame);
    } else {
      raf = 0;
      lastFrame = 0;
    }
  }

  function onScroll() {
    measure();
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function onResize() {
    layoutRow();
    measure();
    draw(Infinity);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", onResize);
  pinQuery.addEventListener("change", onResize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);

  reveals();
  onResize();
})();
