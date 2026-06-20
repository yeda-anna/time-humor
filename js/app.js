/* ============================================================
   SamayStack — the brains (such as they are)
   ============================================================ */
(() => {
  "use strict";

  /* ---------- tiny helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---------- toast ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  /* ---------- floating chess pieces ---------- */
  (() => {
    const wrap = $(".floaters");
    const glyphs = ["♟", "♞", "♝", "♜", "♛", "♚"];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.textContent = rand(glyphs);
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = 1.2 + Math.random() * 2.4 + "rem";
      s.style.animationDuration = 16 + Math.random() * 26 + "s";
      s.style.animationDelay = -Math.random() * 30 + "s";
      wrap.appendChild(s);
    }
  })();

  /* ---------- scroll progress + nav shadow ---------- */
  const progress = $("#scrollProgress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = p + "%";
  }, { passive: true });

  /* ---------- mobile nav ---------- */
  const burger = $("#burger");
  const navLinks = $(".nav-links");
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  /* ---------- hero typing animation ---------- */
  const heroLines = [
    { t: "// career.js — a tragedy in 3 acts", c: "tok-com" },
    { t: "import { confidence } from 'nowhere';", c: "" },
    { t: "", c: "" },
    { t: "function shipToProd(code) {", c: "" },
    { t: "  if (Math.random() > 0.5) return 'works on my machine';", c: "" },
    { t: "  return new Blunder('but make it live'); // mate in 1", c: "" },
    { t: "}", c: "" },
    { t: "", c: "" },
    { t: "while (alive) {", c: "" },
    { t: "  resign();      // confidently", c: "" },
    { t: "  stream(it);    // to thousands", c: "" },
    { t: "}", c: "" },
  ];
  const highlight = (line) => line
    .replace(/(\/\/.*)$/g, '<span class="tok-com">$1</span>')
    .replace(/\b(import|from|function|return|while|if|new|const|let)\b/g, '<span class="tok-key">$1</span>')
    .replace(/'([^']*)'/g, "<span class=\"tok-str\">'$1'</span>")
    .replace(/\b(shipToProd|resign|stream|Blunder|Math|random)\b/g, '<span class="tok-fn">$1</span>')
    .replace(/\b(0\.5|1)\b/g, '<span class="tok-num">$1</span>');

  const heroCode = $("#heroCode");
  (function typeHero() {
    let li = 0, ci = 0, html = "";
    const full = heroLines.map((l) => l.t).join("\n");
    const tick = () => {
      if (li >= heroLines.length) {
        heroCode.innerHTML = highlight(full) + '<span class="cursor-blink"></span>';
        return;
      }
      const line = heroLines[li].t;
      if (ci <= line.length) {
        const done = heroLines.slice(0, li).map((l) => l.t).join("\n");
        const partial = line.slice(0, ci);
        heroCode.innerHTML = highlight(done + (li ? "\n" : "") + partial) + '<span class="cursor-blink"></span>';
        ci++;
        setTimeout(tick, line ? 14 + Math.random() * 24 : 60);
      } else {
        li++; ci = 0;
        setTimeout(tick, 120);
      }
    };
    setTimeout(tick, 500);
  })();

  /* ---------- features ---------- */
  const features = [
    { i: "☁️", t: "Cloud Computing", term: "the cloud", p: "Jab aapka code kisi aur ke computer pe chalta hai, paisa aapka jaata hai, aur crash phir bhi hota hai." },
    { i: "🔁", t: "Recursion", term: "recursion", p: "To understand recursion, first understand recursion. Just like explaining one chess blunder leads to discovering four more." },
    { i: "🐛", t: "Debugging", term: "git blame", p: "The art of staring at code for 3 hours, changing one semicolon, and pretending you knew it all along on stream." },
    { i: "🧠", t: "Machine Learning", term: "the AI", p: "A computer that confidently gives you the wrong answer — basically me analysing my own games." },
    { i: "📦", t: "Containers", term: "docker", p: "We put your broken app in a box so it can be broken consistently, everywhere, for everyone. Scalable failure." },
    { i: "🔐", t: "Cybersecurity", term: "auth", p: "Your password is 'password123' and somehow that's still safer than your last 10 moves in a rapid game." },
    { i: "⛓️", t: "Blockchain", term: "web3", p: "An immutable public ledger of every bad decision you've ever made. Like chess.com's game history, but with extra ego." },
    { i: "🚀", t: "DevOps", term: "ci/cd", p: "Automating the deployment of bugs so fast that nobody — including you — knows what broke or why." },
    { i: "🌐", t: "APIs", term: "rest api", p: "You ask the server nicely for data. Sometimes it says 200 OK. Mostly it says 404, just like my brain mid-tournament." },
  ];
  const fg = $("#featureGrid");
  features.forEach((f) => {
    const el = document.createElement("article");
    el.className = "feature reveal";
    el.innerHTML = `<span class="ficon">${f.i}</span>
      <span class="term">${f.term}</span>
      <h3>${f.t}</h3><p>${f.p}</p>`;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
    fg.appendChild(el);
  });

  /* ---------- testimonials ---------- */
  const testimonials = [
    { a: "🧑‍💻", n: "A Junior Dev", r: "cried in 4K", q: "I asked SamayStack to fix my bug. It opened a chessboard, said 'tujhse na ho payega', and resigned on my behalf. 10/10." },
    { a: "👔", n: "A Tech Lead", r: "still in standup", q: "Our uptime went from 99.9% to 'lol'. Productivity has never been more honest." },
    { a: "🎓", n: "CS Student", r: "viva pending", q: "Finally a platform that explains recursion the way my professor never could — by refusing to explain it." },
    { a: "💸", n: "A VC (allegedly)", r: "ghosted us", q: "No revenue, no users, no plan. Reminds me of myself. Did not invest." },
    { a: "♟️", n: "Chess.com bot", r: "rated 250", q: "Even I have a higher win rate than this platform's deployments. And I'm a tutorial bot." },
    { a: "🔥", n: "Anonymous Hater", r: "comment section", q: "This is the worst thing I've ever seen and I've watched every India's Got Latent episode twice." },
  ];
  const tg = $("#testimonialGrid");
  testimonials.forEach((t) => {
    const el = document.createElement("div");
    el.className = "t-card reveal";
    el.innerHTML = `<p>“${t.q}”</p>
      <div class="t-who"><div class="t-av">${t.a}</div>
      <div><b>${t.n}</b><span>${t.r}</span></div></div>`;
    tg.appendChild(el);
  });

  /* ---------- stats counter ---------- */
  const animateCount = (el) => {
    const target = +el.dataset.count;
    const dur = 1600, start = performance.now();
    const fmt = (n) => target >= 10000 ? Math.floor(n).toLocaleString("en-IN") : Math.floor(n);
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(step);
  };

  /* ---------- reveal + stats via IntersectionObserver ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  const statsIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      animateCount(e.target);
      statsIO.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  $$(".stat b").forEach((el) => statsIO.observe(el));

  /* ---------- ROAST ENGINE ---------- */
  const roasts = [
    "Your code compiles the same way Samay wins games — by accident, rarely, and with a lot of luck.",
    "You don't have bugs, you have <span class='hl'>features that hate you personally</span>.",
    "Your git history reads like a cry for help written in semicolons.",
    "You're not a 10x engineer. You're 10 different juniors in a trench coat googling the same error.",
    "Stack Overflow has a restraining order against your IP address.",
    "Your last commit message was 'fix' — peak storytelling. A real <span class='hl'>cliffhanger</span>.",
    "You resign chess games faster than your code resigns from running.",
    "Your variable names are 'x', 'xx', and 'xfinal_REAL_v2'. The audacity. The drama.",
    "You read documentation the way I read the board — never, and then I act surprised.",
    "You deploy on Fridays. You are the reason the on-call engineer drinks.",
    "Your code is so latent, even the loading spinner gave up and went home.",
    "You said 'it works on my machine.' Beta, your machine is the problem. Sell it.",
    "You've opened 47 Chrome tabs and a void looks back at you from each one.",
    "Your unit tests test one thing: whether you'll cry today. They pass.",
    "You use AI to write code, then use more AI to understand the code the AI wrote. <span class='hl'>Cinematic.</span>",
    "Your tech debt has its own tech debt. It's debt all the way down, like my rating.",
  ];
  let used = [];
  const roastText = $("#roastText");
  const roastBtn = $("#roastBtn");
  const meterFill = $("#meterFill");
  const meterVal = $("#meterVal");
  let tilt = 0;
  roastBtn.addEventListener("click", () => {
    if (used.length === roasts.length) used = [];
    let r;
    do { r = rand(roasts); } while (used.includes(r));
    used.push(r);
    roastText.style.opacity = 0;
    setTimeout(() => {
      roastText.innerHTML = r;
      roastText.style.transition = "opacity .3s";
      roastText.style.opacity = 1;
    }, 160);
    tilt = Math.min(100, tilt + 8 + Math.floor(Math.random() * 12));
    meterFill.style.width = tilt + "%";
    meterVal.textContent = tilt + "%";
    if (tilt >= 100) {
      meterVal.textContent = "MAX TILT 🫠";
      toast("You have reached maximum tilt. Touch grass. Or a queen.");
    }
  });

  /* ---------- INTERACTIVE TERMINAL ---------- */
  const termBody = $("#termBody");
  const termInput = $("#termInput");
  const history = [];
  let hIdx = -1;

  const print = (html, cls = "term-out") => {
    const line = document.createElement("div");
    line.className = "term-line " + cls;
    line.innerHTML = html;
    termBody.appendChild(line);
    termBody.scrollTop = termBody.scrollHeight;
  };

  const fortunes = [
    "Mate in 1 detected. You will not find it.",
    "Your code review came back. It just said 'why'.",
    "Today's lucky number is 404.",
    "The bug is not in the code. The bug is you. Embrace it.",
    "A wild rebase appears. Run.",
  ];

  const commands = {
    help() {
      print("available commands:");
      print("  <b>help</b>       this list of disappointments");
      print("  <b>deploy</b>     ship something cursed to prod");
      print("  <b>chess</b>      get a world-class chess tip (it's bad)");
      print("  <b>roast</b>      summon a roast right here");
      print("  <b>blunder</b>    intentionally make a mistake (your specialty)");
      print("  <b>fortune</b>    receive cryptic developer wisdom");
      print("  <b>sudo</b>       try to feel powerful");
      print("  <b>matrix</b>     enter the latent dimension");
      print("  <b>clear</b>      sweep the evidence");
      print("  <b>whoami</b>     existential crisis as a service");
    },
    deploy() {
      print("Deploying to production...");
      const steps = ["  building (on vibes)... ok", "  running tests... skipped (brave)", "  pushing to main on a Friday... done", "  ▒▒▒▒▒▒▒▒▒▒ 100%"];
      steps.forEach((s, i) => setTimeout(() => print(s), (i + 1) * 350));
      setTimeout(() => print("✅ Deployed! It's already on fire. <b>This is fine.</b>", "term-out"), (steps.length + 1) * 350);
    },
    chess() {
      const tips = [
        "Control the center. Then lose it immediately. Tradition.",
        "Always sacrifice your queen. Not strategically. Just for the content.",
        "If you're losing, knock over the board and call it a draw.",
        "Castle early, resign earlier.",
        "The knight moves in an L. L for the result you're about to get.",
      ];
      print("♟️ " + rand(tips));
    },
    roast() {
      const r = rand(roasts).replace(/<[^>]+>/g, "");
      print("🔥 " + r, "term-err");
    },
    blunder() {
      print("Blunder executed successfully. ✅", "term-echo");
      print("(this is the only thing that has ever worked on the first try)");
    },
    fortune() { print("🔮 " + rand(fortunes)); },
    whoami() {
      print("you are: a developer", "term-echo");
      print("rated: 250 (chess), 0 (life)", "term-echo");
      print("status: <b>latent</b>", "term-echo");
    },
    sudo() {
      print("Nice try. You don't have permissions. Nobody does. We all just pretend.", "term-err");
    },
    matrix() {
      runMatrix();
      print("entering the latent dimension... press any key to leave.", "term-echo");
    },
    clear() { termBody.innerHTML = ""; },
    ls() { print("blunders/  regrets/  node_modules/  (node_modules is 4.2GB, as is tradition)"); },
    exit() { print("there is no exit. only more standups.", "term-err"); },
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    print(`<span class="term-prompt">❯</span> ${raw.replace(/</g, "&lt;")}`, "term-echo");
    history.push(raw); hIdx = history.length;
    if (commands[cmd]) commands[cmd]();
    else print(`command not found: ${cmd.replace(/</g, "&lt;")} — try <b>help</b> (or therapy)`, "term-err");
  };

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { runCommand(termInput.value); termInput.value = ""; }
    else if (e.key === "ArrowUp") { if (hIdx > 0) termInput.value = history[--hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hIdx < history.length - 1) termInput.value = history[++hIdx]; else { hIdx = history.length; termInput.value = ""; } }
  });
  $("#terminal-box").addEventListener("click", () => termInput.focus());

  /* ---------- matrix rain overlay ---------- */
  function runMatrix() {
    const c = document.createElement("canvas");
    Object.assign(c.style, { position: "fixed", inset: 0, zIndex: 300, background: "#000" });
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    resize();
    const chars = "♟♞♝♜♛♚01SAMAYLATENT".split("");
    const cols = Math.floor(c.width / 16);
    const drops = Array(cols).fill(1);
    let raf;
    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#34d399";
      ctx.font = "15px monospace";
      drops.forEach((y, i) => {
        ctx.fillText(rand(chars), i * 16, y * 16);
        if (y * 16 > c.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const kill = () => { cancelAnimationFrame(raf); c.remove(); removeEventListener("keydown", kill); removeEventListener("click", kill); };
    setTimeout(() => { addEventListener("keydown", kill); addEventListener("click", kill); }, 400);
    addEventListener("resize", resize);
  }

  /* ---------- chessboard easter egg ---------- */
  const board = $("#chessboard");
  const startPos = [
    "♜♞♝♛♚♝♞♜",
    "♟♟♟♟♟♟♟♟",
    "........",
    "........",
    "........",
    "........",
    "♙♙♙♙♙♙♙♙",
    "♖♘♗♕♔♗♘♖",
  ];
  const blackPieces = "♜♞♝♛♚♟";
  startPos.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      const sq = document.createElement("div");
      sq.className = "sq " + ((r + c) % 2 ? "dark" : "light");
      if (ch !== ".") {
        const span = document.createElement("span");
        span.textContent = ch;
        span.className = blackPieces.includes(ch) ? "piece-b" : "piece-w";
        sq.appendChild(span);
      }
      board.appendChild(sq);
    });
  });
  const endNote = $("#endgameNote");
  const boardLines = [
    "♟️ You resigned. A respectable choice.",
    "♟️ Stalemate. Just like your sprint.",
    "♟️ Brilliant move!! (it was not brilliant)",
    "♟️ Blunder. ?? Yeah that tracks.",
    "♟️ GG. Touch grass now.",
  ];
  board.addEventListener("click", () => {
    endNote.textContent = rand(boardLines);
    board.animate([{ transform: "rotate(0)" }, { transform: "rotate(2deg)" }, { transform: "rotate(-2deg)" }, { transform: "rotate(0)" }], { duration: 300 });
  });

  /* ---------- konami code ---------- */
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kPos = 0;
  addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === konami[kPos].toLowerCase() || e.key === konami[kPos]) {
      kPos++;
      if (kPos === konami.length) {
        kPos = 0;
        toast("🎉 CHECKMATE MODE UNLOCKED — chaos engaged");
        document.body.style.animation = "none";
        confettiPieces();
        runMatrix();
      }
    } else kPos = 0;
  });
  $("#konamiHint").addEventListener("click", () => toast("↑ ↑ ↓ ↓ ← → ← → B A — type it on your keyboard, genius"));

  /* ---------- confetti (chess pieces) ---------- */
  function confettiPieces() {
    const glyphs = ["♟", "♞", "♝", "♜", "♛", "♚", "🔥", "🎉"];
    for (let i = 0; i < 60; i++) {
      const s = document.createElement("span");
      s.textContent = rand(glyphs);
      Object.assign(s.style, {
        position: "fixed", left: Math.random() * 100 + "vw", top: "-40px",
        fontSize: 1 + Math.random() * 1.6 + "rem", zIndex: 250, pointerEvents: "none",
      });
      document.body.appendChild(s);
      s.animate([
        { transform: "translateY(0) rotate(0)", opacity: 1 },
        { transform: `translateY(110vh) rotate(${720 * (Math.random() > .5 ? 1 : -1)}deg)`, opacity: 0.9 },
      ], { duration: 2500 + Math.random() * 1500, easing: "cubic-bezier(.4,.1,.6,1)" })
        .onfinish = () => s.remove();
    }
  }

  /* ---------- konsole love note ---------- */
  console.log("%c♞ SamayStack", "font-size:28px;font-weight:bold;color:#a78bfa;");
  console.log("%cYou opened the console. Of course you did. Type the Konami code on the page for a surprise. ↑↑↓↓←→←→BA", "color:#34d399;font-family:monospace;");

  toast("Welcome to SamayStack. Abandon competence, all ye who enter. ♟️");
})();
