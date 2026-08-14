/* ============================================================
   ANAM'S BIRTHDAY — INTERACTIONS
   ============================================================ */

(function () {
  "use strict";

  const CONFETTI_COLORS = ["#F3DCE2", "#DCCFEF", "#E4C089", "#4A2650", "#FBF4EC"];

  /* ---------------------------------------------------------
     1. Hero name — letter-by-letter reveal
     --------------------------------------------------------- */
  function buildHeroName() {
    const el = document.getElementById("heroName");
    if (!el) return;
    const text = "Happy Birthday, Anam";
    el.innerHTML = "";
    let delay = 0.4;
    [...text].forEach((ch) => {
      const span = document.createElement("span");
      span.className = "letter";
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.style.animationDelay = delay.toFixed(2) + "s";
      el.appendChild(span);
      delay += ch === " " ? 0.02 : 0.045;
    });
  }

  /* ---------------------------------------------------------
     2. Sparkle particles (lightweight, capped count)
     --------------------------------------------------------- */
  function spawnSparkles(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      const size = 2 + Math.random() * 3;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = 30 + Math.random() * 60 + "%";
      s.style.animationDuration = 3 + Math.random() * 4 + "s";
      s.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(s);
    }
  }

  /* ---------------------------------------------------------
     3. Confetti burst
     --------------------------------------------------------- */
  function confettiBurst(count) {
    count = count || 60;
    const frag = document.createDocumentFragment();
    const pieces = [];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.background = color;
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      const duration = 2.6 + Math.random() * 1.8;
      piece.style.animationDuration = duration + "s";
      piece.style.animationDelay = Math.random() * 0.4 + "s";
      piece.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      frag.appendChild(piece);
      pieces.push(piece);
    }
    document.body.appendChild(frag);
    setTimeout(() => pieces.forEach((p) => p.remove()), 5200);
  }

  /* ---------------------------------------------------------
     4. Open Your Surprise — unlock main experience
     --------------------------------------------------------- */
  function initHeroOpen() {
    const btn = document.getElementById("openSurpriseBtn");
    const main = document.getElementById("mainContent");
    if (!btn || !main) return;

    btn.addEventListener("click", () => {
      document.body.classList.remove("locked");
      main.classList.add("revealed");
      confettiBurst(46);
      const messageSection = document.getElementById("messageSection");
      if (messageSection) {
        setTimeout(() => {
          messageSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 250);
      }
    });
  }

  /* ---------------------------------------------------------
     5. Scroll reveal for .reveal / .reveal-scale elements
     --------------------------------------------------------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal, .reveal-scale");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     6. Typing animation for the personal message
     --------------------------------------------------------- */
  function initTypedMessage() {
    const section = document.getElementById("messageSection");
    const target = document.getElementById("typedMessage");
    const signoff = document.getElementById("messageSignoff");
    if (!section || !target) return;

    const message =
      "Anam, I hope today feels as good as you make everyone else feel. " +
      "You have this way of making ordinary moments a little brighter, a little funnier, " +
      "a little more \u201cus\u201d \u2014 and honestly, that's rare. " +
      "So here's to another year of you being exactly, unapologetically yourself. " +
      "Happy birthday.";

    let typed = false;

    function typeOut() {
      if (typed) return;
      typed = true;
      let i = 0;
      target.innerHTML = "";
      const cursor = document.createElement("span");
      cursor.className = "typed-cursor";

      const textNode = document.createTextNode("");
      target.appendChild(textNode);
      target.appendChild(cursor);

      const speed = 18;
      function step() {
        if (i <= message.length) {
          textNode.textContent = message.slice(0, i);
          i++;
          setTimeout(step, speed);
        } else {
          cursor.remove();
          if (signoff) {
            signoff.style.transition = "opacity 0.8s ease, transform 0.8s ease";
            signoff.style.transform = "translateY(0)";
            requestAnimationFrame(() => { signoff.style.opacity = "1"; });
          }
        }
      }
      step();
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              typeOut();
              io.disconnect();
            }
          });
        },
        { threshold: 0.4 }
      );
      io.observe(section);
    } else {
      typeOut();
    }
  }

  /* ---------------------------------------------------------
     7. Music toggle — never blocks the page if missing/blocked
     --------------------------------------------------------- */
  function initMusic() {
    const btn = document.getElementById("musicToggle");
    const audio = document.getElementById("birthdaySong");
    const iconOff = document.getElementById("musicIconOff");
    const bars = document.getElementById("musicBars");
    const label = document.getElementById("musicLabel");
    if (!btn || !audio) return;

    let isPlaying = false;

    function setPlayingUI(playing) {
      isPlaying = playing;
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute("aria-label", playing ? "Pause birthday music" : "Play birthday music");
      iconOff.style.display = playing ? "none" : "block";
      bars.style.display = playing ? "inline-block" : "none";
      if (label) label.textContent = playing ? "Playing" : "Play Music";
    }

    function fadeIn(el, target, duration) {
      const steps = 20;
      const stepTime = duration / steps;
      let count = 0;
      el.volume = 0;
      const interval = setInterval(() => {
        count++;
        el.volume = Math.min(target, (target * count) / steps);
        if (count >= steps) clearInterval(interval);
      }, stepTime);
    }

    btn.addEventListener("click", () => {
      if (!isPlaying) {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              fadeIn(audio, 0.55, 900);
              setPlayingUI(true);
            })
            .catch(() => {
              // Autoplay blocked or file missing — fail silently, site still works.
              setPlayingUI(false);
            });
        } else {
          setPlayingUI(true);
        }
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    audio.addEventListener("error", () => {
      // No audio file present — hide the control rather than leave a dead button.
      btn.style.display = "none";
    });
  }

  /* ---------------------------------------------------------
     8. Birthday cake — candles
     --------------------------------------------------------- */
  function initCake() {
    const section = document.getElementById("cakeSection");
    const candles = document.querySelectorAll(".candle");
    const hint = document.getElementById("cakeHint");
    const revealText = document.getElementById("cakeRevealText");
    if (!section || !candles.length) return;

    let remaining = candles.length;

    candles.forEach((candle) => {
      candle.addEventListener("click", () => {
        if (candle.classList.contains("out")) return;
        candle.classList.add("out");
        remaining--;

        if (remaining > 0) {
          hint.textContent = remaining + " candle" + (remaining === 1 ? "" : "s") + " left to blow out";
        } else {
          hint.textContent = "make a wish...";
          section.classList.add("blown");
          spawnSparkles("cakeParticles", 24);
          confettiBurst(70);

          const audio = document.getElementById("birthdaySong");
          if (audio && !audio.paused) {
            audio.volume = Math.min(0.75, audio.volume + 0.2);
          }

          setTimeout(() => revealText.classList.add("show"), 500);
        }
      });

      candle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          candle.click();
        }
      });
      candle.setAttribute("tabindex", "0");
      candle.setAttribute("role", "button");
      candle.setAttribute("aria-label", "Blow out candle");
    });
  }

  /* ---------------------------------------------------------
     9. Final surprise — gift box
     --------------------------------------------------------- */
  function initGiftBox() {
    const box = document.getElementById("giftBox");
    const hint = document.getElementById("giftHint");
    const reveal = document.getElementById("giftReveal");
    if (!box) return;

    function openGift() {
      if (box.classList.contains("opened")) return;
      box.classList.add("opened");
      hint.textContent = "\u2764\ufe0f";
      confettiBurst(90);
      setTimeout(() => reveal.classList.add("show"), 350);
      setTimeout(() => {
        reveal.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }

    box.addEventListener("click", openGift);
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGift();
      }
    });
  }

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildHeroName();
    spawnSparkles("heroParticles", 18);
    initHeroOpen();
    initScrollReveal();
    initTypedMessage();
    initMusic();
    initCake();
    initGiftBox();
  });
})();
