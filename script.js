/* ==========================================================================
   CERTIFICATE OF USELESSNESS — SCRIPT.JS
   Modular Vanilla ES6+ | Silent Comedy Experience | Exports | LocalStorage
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA LIBRARIES
     ------------------------------------------------------------------------ */
  const STORAGE = {
    certs: 'idut_saved_certs_v2',
    hofSalutes: 'idut_hof_salutes_v2',
    legend: 'idut_ultimate_legend_v2',
  };

  const REACTIONS = [
    { scenario: "When someone says there is an exam tomorrow:", reaction: '"FHAaaaa!"', emoji: "😱", sub: "Immediately starts calculating minimum passing marks." },
    { scenario: "When your salary arrives:", reaction: '"Chalta hai!"', emoji: "💸", sub: "Gone in 3 hours paying bills, EMI, and momos." },
    { scenario: "When someone asks you to do work:", reaction: '"System Hang!"', emoji: "💻", sub: "Error 404: Motivation driver not installed." },
    { scenario: "When your friend says he studied everything:", reaction: '"Emotional Damage!"', emoji: "💥", sub: "Betrayal of the highest order." },
    { scenario: "When your teacher says surprise test:", reaction: '"Moye Moye!"', emoji: "💔", sub: "Black-and-white sad music intensifies." },
    { scenario: "When Mom checks your room after 2 hours of 'studying':", reaction: '"Arey bhai bhai bhai!"', emoji: "🫣", sub: "Quickly opens an actual textbook upside down." },
    { scenario: "When someone says 'Let's go on a morning walk at 5 AM':", reaction: '"Main nahi karunga!"', emoji: "😴", sub: "My blanket has an official court stay order." },
  ];

  const INTERVIEW_QUESTIONS = [
    {
      q: "1. How many hours do you sleep daily?",
      opts: ["8 hours + 3 strategic naps", "12 hours (professional level)", "Sleep? I just blink for 9 hours", "Till Mom turns off the fan"],
    },
    {
      q: "2. Have you ever opened your phone to check the time and spent two hours scrolling?",
      opts: ["Every single day, proudly", "Wait, what time is it right now?", "Yes, and I still forgot the time", "Only two hours? Amateur numbers"],
    },
    {
      q: "3. How many times do you say 'Tomorrow I will start'?",
      opts: ["Daily since 2019", "999+ times and counting", "I'll answer this tomorrow", "It is my official morning prayer"],
    },
    {
      q: "4. Do you open the fridge repeatedly expecting new food?",
      opts: ["Yes, maybe pizza spawned inside", "4 times per hour like checking email", "I stare at it for emotional support", "Only when bored (so always)"],
    },
    {
      q: "5. Have you ever forgotten why you entered a room?",
      opts: ["Yes, I walk back out to reboot my brain", "I stand there like a Sims character", "Happened twice before this quiz", "Wait, why am I on this website?"],
    },
    {
      q: "6. Do you avoid work even when you have nothing else to do?",
      opts: ["Yes, staring at a wall is busy work", "Avoiding work IS my full-time job", "I organize folders to feel productive", "Doing nothing requires stamina"],
    },
    {
      q: "7. Are you an expert at doing nothing?",
      opts: ["Grandmaster Black-Belt level", "I deserve a government pension for it", "Zero output, maximum confidence", "Yes, please mail my trophy"],
    },
  ];

  const VERIFY_MESSAGES = [
    "Checking your brain activity...",
    "Contacting your pillow...",
    "Asking your family about your laziness...",
    "Searching for hidden talent...",
    "Checking your sleeping records...",
    "Consulting the International Lazy Association...",
    "Your application is confusing our officers...",
    "All officers have gone for a nap...",
  ];

  const TALENTS_25 = [
    "Professional Sleeper",
    "Certified Overthinker",
    "CEO of Doing Nothing",
    "Master of Wasting Time",
    "National Level Procrastinator",
    "Professional Daydreamer",
    "Full-Time Mobile Scroller",
    "Expert in Making Excuses",
    "Master of Avoiding Work",
    "Professional Latecomer",
    "World-Class Lazy Human",
    "Chief Reels Officer",
    "Certified Drama Creator",
    "Expert in Ignoring Messages",
    "Professional Online Shopper",
    "Master of Forgetting Things",
    "Bathroom Philosopher",
    "Champion of Last-Minute Work",
    "Professional Nap Specialist",
    "Unemployed Legend",
    "Chief of Useless Operations",
    "International Level Chatterbox",
    "Certified Mood Changer",
    "Master of Watching Reels",
    "Lifetime Achievement in Laziness",
  ];

  const ROAST_POOL = [
    "Your talent is so useless that even your talent resigned.",
    "Your brain is running on a free trial.",
    "Even Google cannot find your productivity.",
    "Your responsibilities have officially blocked you.",
    "You are not lazy. You are in energy-saving mode.",
    "Your future is loading since 2005.",
    "Your alarm clock filed a complaint for emotional harassment.",
    "If scrolling Reels burned calories, you'd be an Olympic sprinter.",
  ];

  const COURT_SENTENCES = {
    "Sleeping during working hours": "Sentenced to 10 years of staring at an unplugged ceiling fan without a pillow.",
    "Ignoring WhatsApp messages": "Sentenced to reply 'Ok' to 400 Good Morning family forwards immediately.",
    "Watching reels for five hours": "Sentenced to 24 hours of watching paint dry at 0.5x playback speed.",
    "Saying 'five more minutes'": "Sentenced to wake up at 5:00 AM every Sunday to buy fresh dhaniya.",
    "Eating someone else's food": "Sentenced to wash everyone's tiffin boxes for one whole fiscal year.",
    "Submitting assignments at the last minute": "Sentenced to write 1,000 words with a slow WiFi connection and 2% battery.",
  };

  const HALL_RECORDS = [
    { id: "hof-1", emoji: "😴", stat: "19 hours", label: "Longest Nap", note: "Fictional Record • Interrupted only for snacks", base: 312 },
    { id: "hof-2", emoji: "🗣️", stat: "147", label: "Most Excuses in One Day", note: "Fictional Record • Including 'dog ate my WiFi'", base: 245 },
    { id: "hof-3", emoji: "📅", stat: "8 years", label: "Longest Procrastination", note: "Fictional Record • Still 'starting on Monday'", base: 519 },
    { id: "hof-4", emoji: "📱", stat: "10,000", label: "Most Reels Watched", note: "Fictional Record • Thumb insured for ₹1 Crore", base: 408 },
    { id: "hof-5", emoji: "🔁", stat: "999", label: "Most Times Saying 'Tomorrow'", note: "Fictional Record • Tomorrow never arrived", base: 677 },
  ];

  /* ------------------------------------------------------------------------
     2. UTILITIES (TOASTS, CONFETTI, STORAGE)
     ------------------------------------------------------------------------ */
  function loadStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function showToast(msg) {
    const box = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  function burstConfetti() {
    if (typeof window.confetti === "function") {
      window.confetti({
        particleCount: 85,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#fde047", "#ec4899", "#a855f7", "#22d3ee", "#ffffff"],
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // All 15 comedy sound effects (preloaded with encodeURI, zero overlap)
  const SFX_FILES = {
    faaaa: "faaaa.mp3",
    doge: "1765855574990-kpo15.mp3",
    maja: "Abhi-Maja-Aayega-Na-Bhidu.mp3",
    bhai: "Bhai Bhai Bhai.mp3",
    shuru: "Chaliye Shuru Karte Hai.mp3",
    chicken: "Chicken On Tree Screaming.mp3",
    crow: "Crow Sound Caw.mp3",
    eh: "Eh Eh Eh Ehhhhhhhhhhh.mp3",
    fart: "Fart.mp3",
    star: "Football Star.mp3",
    wah: "Modi Ji Wah.mp3",
    pew: "Pew_Pew.mp3",
    ruko: "Ruko-Jara.mp3",
    tech: "Technologiya.mp3",
    tada: "Tum Dum Tedau.mp3",
  };

  const sfxBank = Object.fromEntries(
    Object.entries(SFX_FILES).map(([key, file]) => {
      const audio = new Audio(encodeURI(file));
      audio.preload = "auto";
      return [key, audio];
    })
  );

  function stopComedySounds() {
    Object.values(sfxBank).forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }

  function playSfx(key) {
    const audio = sfxBank[key];
    if (!audio) return;
    stopComedySounds();
    audio.play().catch(() => {});
  }

  /* ------------------------------------------------------------------------
     3. BACKGROUND EMOJIS & NAVIGATION
     ------------------------------------------------------------------------ */
  function initAtmosphereAndNav() {
    const container = document.getElementById("floating-emojis");
    const icons = ["😂", "😴", "🏆", "📱", "💸", "🤪", "☕", "🔥", "✨"];
    for (let i = 0; i < 18; i++) {
      const span = document.createElement("span");
      span.className = "float-emoji";
      span.textContent = icons[i % icons.length];
      span.style.left = `${Math.random() * 96}%`;
      span.style.fontSize = `${16 + Math.random() * 16}px`;
      span.style.animationDuration = `${15 + Math.random() * 16}s`;
      span.style.animationDelay = `${-Math.random() * 18}s`;
      container.appendChild(span);
    }

    const toggle = document.getElementById("mobile-nav-toggle");
    const menu = document.getElementById("nav-menu");
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    const pendingEl = document.getElementById("stat-pending");
    let pending = 9999;
    setInterval(() => {
      pending += Math.floor(Math.random() * 3) + 1;
      pendingEl.textContent = pending.toLocaleString();
    }, 4500);

    const heroGenBtn = document.getElementById("hero-generate-btn");
    if (heroGenBtn) {
      heroGenBtn.addEventListener("click", () => playSfx("shuru"));
    }

    const checkBtn = document.getElementById("check-uselessness-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => playSfx("doge"));
    }
  }

  /* ------------------------------------------------------------------------
     4. WHAT IS YOUR REACTION? ENGINE
     ------------------------------------------------------------------------ */
  function initReactionEngine() {
    const btn = document.getElementById("generate-reaction-btn");
    const display = document.getElementById("reaction-display");
    const scen = document.getElementById("reaction-scenario");
    const emoji = document.getElementById("reaction-emoji");
    const text = document.getElementById("reaction-text");
    const sub = document.getElementById("reaction-sub");
    let lastIdx = -1;

    btn.addEventListener("click", () => {
      let idx = Math.floor(Math.random() * REACTIONS.length);
      if (idx === lastIdx) idx = (idx + 1) % REACTIONS.length;
      lastIdx = idx;

      const r = REACTIONS[idx];
      scen.textContent = r.scenario;
      emoji.textContent = r.emoji;
      text.textContent = r.reaction;
      sub.textContent = r.sub;

      display.classList.remove("anim-bounce");
      void display.offsetWidth;
      display.classList.add("anim-bounce");

      if (r.reaction.includes("FHA")) {
        playSfx("faaaa");
      } else if (r.reaction.includes("bhai")) {
        playSfx("bhai");
      } else if (r.reaction.includes("System")) {
        playSfx("tech");
      } else if (r.reaction.includes("Emotional")) {
        playSfx("eh");
      } else if (r.reaction.includes("Moye")) {
        playSfx("crow");
      } else if (r.reaction.includes("Chalta")) {
        playSfx("wah");
      } else {
        playSfx("doge");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. 7-QUESTION USELESSNESS INTERVIEW
     ------------------------------------------------------------------------ */
  function initInterview() {
    const pText = document.getElementById("interview-progress-text");
    const pFill = document.getElementById("interview-progress-fill");
    const tag = document.getElementById("interview-tag");
    const qView = document.getElementById("interview-q-view");
    const rView = document.getElementById("interview-result-view");
    const qTitle = document.getElementById("interview-question");
    const optsBox = document.getElementById("interview-options");
    const summaryBadge = document.getElementById("interview-summary-badge");

    let step = 0;

    function renderStep() {
      const item = INTERVIEW_QUESTIONS[step];
      const total = INTERVIEW_QUESTIONS.length;
      pText.textContent = `Question ${step + 1} of ${total}`;
      pFill.style.width = `${((step + 1) / total) * 100}%`;
      tag.textContent = step < 3 ? "HR Checking Laziness..." : "Alert: Peak Uselessness Detected";
      qTitle.textContent = item.q;

      optsBox.innerHTML = item.opts
        .map((opt) => `<button class="interview-opt" type="button">${opt}</button>`)
        .join("");

      optsBox.querySelectorAll(".interview-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          step += 1;
          if (step < total) {
            renderStep();
          } else {
            qView.classList.add("hidden");
            rView.classList.remove("hidden");
            tag.textContent = "Qualification: 100% Approved";
            summaryBadge.textContent = "Officer Verdict: Zero employable focus detected. Welcome aboard!";
            playSfx("maja");
            burstConfetti();
          }
        });
      });
    }

    document.getElementById("go-to-verify-btn").addEventListener("click", () => {
      playSfx("ruko");
    });

    document.getElementById("retake-interview-btn").addEventListener("click", () => {
      playSfx("eh");
      step = 0;
      rView.classList.add("hidden");
      qView.classList.remove("hidden");
      renderStep();
    });

    renderStep();
  }

  /* ------------------------------------------------------------------------
     6. FAKE GOVERNMENT VERIFICATION
     ------------------------------------------------------------------------ */
  function initVerification() {
    const startBtn = document.getElementById("start-verify-btn");
    const label = document.getElementById("verify-phase-label");
    const pct = document.getElementById("verify-pct");
    const fill = document.getElementById("verify-progress-fill");
    const log = document.getElementById("verify-log");
    const banner = document.getElementById("verify-approved-banner");
    let running = false;

    startBtn.addEventListener("click", () => {
      if (running) return;
      running = true;
      playSfx("ruko");
      startBtn.disabled = true;
      banner.classList.add("hidden");
      log.innerHTML = "";
      fill.style.width = "0%";
      pct.textContent = "0%";

      let idx = 0;
      const tick = () => {
        const msg = VERIFY_MESSAGES[idx];
        const progress = Math.round(((idx + 1) / VERIFY_MESSAGES.length) * 100);
        label.textContent = msg;
        pct.textContent = `${progress}%`;
        fill.style.width = `${progress}%`;

        const p = document.createElement("p");
        p.textContent = `[GOV-LOG ${progress}%] ${msg}`;
        log.appendChild(p);
        log.scrollTop = log.scrollHeight;

        idx += 1;
        if (idx < VERIFY_MESSAGES.length) {
          setTimeout(tick, 620);
        } else {
          setTimeout(() => {
            banner.classList.remove("hidden");
            label.textContent = "Verification complete!";
            playSfx("wah");
            burstConfetti();
            running = false;
            startBtn.disabled = false;
          }, 420);
        }
      };

      tick();
    });
  }

  /* ------------------------------------------------------------------------
     7. RUNAWAY BUTTON PRANK
     ------------------------------------------------------------------------ */
  function initRunawayPrank() {
    const stage = document.getElementById("prank-stage");
    const attemptsEl = document.getElementById("prank-attempts");
    const msgEl = document.getElementById("prank-message");
    let attempts = 0;

    function dodgeButton(btn) {
      attempts += 1;
      attemptsEl.textContent = attempts;
      playSfx("fart");

      const stageRect = stage.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const maxX = Math.max(12, stageRect.width - btnRect.width - 16);
      const maxY = Math.max(12, stageRect.height - btnRect.height - 16);

      btn.style.position = "absolute";
      btn.style.left = `${Math.floor(Math.random() * maxX)}px`;
      btn.style.top = `${Math.floor(Math.random() * maxY)}px`;

      if (attempts >= 5) {
        msgEl.textContent = "HAHAHA! Even our buttons don't want to work!";
      } else {
        msgEl.textContent = `Nice try! Button escaped (${attempts}/5)`;
      }
    }

    stage.querySelectorAll(".runaway-btn").forEach((btn) => {
      btn.addEventListener("mouseenter", () => dodgeButton(btn));
      btn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        dodgeButton(btn);
      }, { passive: false });
      btn.addEventListener("click", () => dodgeButton(btn));
    });
  }

  /* ------------------------------------------------------------------------
     8. CERTIFICATE GENERATOR, SCORE, ROASTS, SCANNER, PNG & PDF EXPORTS
     ------------------------------------------------------------------------ */
  function initCertificateSystem() {
    const talentSelect = document.getElementById("input-talent");
    talentSelect.innerHTML = TALENTS_25.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");

    const form = document.getElementById("cert-form");
    const nameInput = document.getElementById("input-name");
    const levelSelect = document.getElementById("input-level");
    const descInput = document.getElementById("input-desc");

    const nameView = document.getElementById("cert-name-view");
    const talentView = document.getElementById("cert-talent-view");
    const levelView = document.getElementById("cert-level-view");
    const descView = document.getElementById("cert-desc-view");
    const noView = document.getElementById("cert-no-view");
    const dateView = document.getElementById("cert-date-view");

    const scoreTitle = document.getElementById("score-rank-title");
    const scoreBig = document.getElementById("score-big");
    const scoreFill = document.getElementById("score-progress-fill");
    const scoreMsg = document.getElementById("score-funny-msg");

    const feedbackBox = document.getElementById("cert-feedback-box");
    const feedbackTitle = document.getElementById("cert-feedback-title");
    const feedbackText = document.getElementById("cert-feedback-text");
    const anotherRoastBtn = document.getElementById("another-roast-btn");

    let currentCert = null;
    let savedCerts = loadStore(STORAGE.certs, []);

    function makeCertNumber() {
      return `IDUT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    function formattedDate() {
      return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    }

    function computeUselessnessScore() {
      const score = Math.floor(50 + Math.random() * 51);
      let tier = "Beginner Lazy";
      let note = "Not bad, you still accidentally do work sometimes.";

      if (score >= 100) {
        tier = "GOD OF USELESSNESS";
        note = "Even gravity refuses to pull you off the sofa!";
      } else if (score >= 95) {
        tier = "National Legend";
        note = "Padma-Chalta-Hai level commitment to zero output.";
      } else if (score >= 85) {
        tier = "CEO of Nothing";
        note = "Quarterly report: 100% scrolling, 0% regrets.";
      } else if (score >= 70) {
        tier = "Professional Sleeper";
        note = "Your pillow officially considers you family.";
      }
      return { score, tier, note };
    }

    function readFormData(keepSerial = false) {
      return {
        name: nameInput.value.trim() || "Anonymous Couch Legend",
        talent: talentSelect.value,
        level: levelSelect.value,
        desc: descInput.value.trim() || "Demonstrated shameless commitment to ignoring responsibilities.",
        certNo: keepSerial && currentCert ? currentCert.certNo : makeCertNumber(),
        date: formattedDate(),
      };
    }

    function renderCertificate(cert) {
      currentCert = cert;
      nameView.textContent = cert.name;
      talentView.textContent = cert.talent;
      levelView.textContent = cert.level.toUpperCase();
      descView.textContent = `"${cert.desc}"`;
      noView.textContent = cert.certNo;
      dateView.textContent = cert.date;
    }

    function updateScoreUI(res) {
      scoreTitle.textContent = res.tier;
      scoreBig.textContent = `${res.score}%`;
      scoreFill.style.width = `${res.score}%`;
      scoreMsg.textContent = res.note;
    }

    [nameInput, talentSelect, levelSelect, descInput].forEach((el) => {
      el.addEventListener("input", () => renderCertificate(readFormData(true)));
      el.addEventListener("change", () => renderCertificate(readFormData(true)));
    });

    document.getElementById("random-talent-btn").addEventListener("click", () => {
      playSfx("pew");
      talentSelect.value = TALENTS_25[Math.floor(Math.random() * TALENTS_25.length)];
      renderCertificate(readFormData(true));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const cert = readFormData(false);
      renderCertificate(cert);
      const scoreRes = computeUselessnessScore();
      updateScoreUI(scoreRes);

      savedCerts.unshift({ ...cert, score: scoreRes.score, tier: scoreRes.tier });
      savedCerts = savedCerts.slice(0, 12);
      saveStore(STORAGE.certs, savedCerts);
      renderSavedCerts();

      playSfx("maja");
      burstConfetti();
      showToast(`📜 Certificate ${cert.certNo} issued! Score: ${scoreRes.score}% (${scoreRes.tier})`);
    });

    document.getElementById("verify-cert-btn").addEventListener("click", () => {
      playSfx("pew");
      const beam = document.getElementById("scanner-beam");
      beam.classList.remove("hidden");
      feedbackBox.classList.remove("hidden");
      anotherRoastBtn.classList.add("hidden");
      feedbackTitle.textContent = "🔎 SCANNING CERTIFICATE...";
      feedbackText.textContent = "Inspecting authenticity and laziness radiation levels...";

      setTimeout(() => {
        beam.classList.add("hidden");
        playSfx("tech");
        feedbackTitle.textContent = "🚨 VERIFICATION SCAN COMPLETE";
        feedbackText.textContent = "WARNING! THIS PERSON IS DANGEROUSLY USELESS.";
      }, 1700);
    });

    document.getElementById("roast-cert-btn").addEventListener("click", () => {
      playSfx("crow");
      feedbackBox.classList.remove("hidden");
      anotherRoastBtn.classList.add("hidden");
      feedbackTitle.textContent = "💀 CERTIFICATE ROAST";
      feedbackText.textContent = "Congratulations! Even your certificate is embarrassed to be associated with you.";
    });

    function showTalentRoast() {
      const c = currentCert || readFormData(true);
      const customRoasts = [
        `As a "${c.talent}", even your WiFi router works harder than you.`,
        `You unlocked "${c.level}" in "${c.talent}"—your parents' WhatsApp group is speechless.`,
        ...ROAST_POOL,
      ];
      const pick = customRoasts[Math.floor(Math.random() * customRoasts.length)];
      playSfx("eh");
      feedbackBox.classList.remove("hidden");
      anotherRoastBtn.classList.remove("hidden");
      feedbackTitle.textContent = "🔥 ROAST ME BRO";
      feedbackText.textContent = pick;
    }

    document.getElementById("roast-me-btn").addEventListener("click", showTalentRoast);
    anotherRoastBtn.addEventListener("click", showTalentRoast);

    function buildCertificateCanvas(cert) {
      const W = 2000;
      const H = 1414;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const grad = ctx.createRadialGradient(W / 2, 160, 80, W / 2, H / 2, W * 0.75);
      grad.addColorStop(0, "#29164f");
      grad.addColorStop(1, "#0b0618");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 10;
      ctx.strokeRect(52, 52, W - 104, H - 104);

      ctx.save();
      ctx.setLineDash([14, 10]);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.strokeRect(82, 82, W - 164, H - 164);
      ctx.restore();

      ctx.textAlign = "center";
      ctx.fillStyle = "#fde047";
      ctx.font = "bold 26px monospace";
      ctx.fillText("INTERNATIONAL DEPARTMENT OF USELESS TALENTS", W / 2, 175);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "italic 26px Georgia, serif";
      ctx.fillText('"Recognizing Skills That Nobody Asked For!"', W / 2, 222);

      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 80px Georgia, serif";
      ctx.fillText("CERTIFICATE OF USELESSNESS", W / 2, 325);

      ctx.font = "bold 24px monospace";
      const lvl = cert.level.toUpperCase();
      const pw = Math.max(440, ctx.measureText(lvl).width + 80);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(W / 2 - pw / 2, 368, pw, 54, 27);
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.fillText(lvl, W / 2, 403);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = "32px sans-serif";
      ctx.fillText("This prestigious certificate is awarded to", W / 2, 505);

      ctx.fillStyle = "#fde047";
      ctx.font = "bold 76px Georgia, serif";
      ctx.fillText(cert.name, W / 2, 600);

      ctx.fillStyle = "#f1f5f9";
      ctx.font = "32px sans-serif";
      ctx.fillText("for demonstrating extraordinary excellence in the highly unnecessary field of", W / 2, 678);

      ctx.fillStyle = "#f472b6";
      ctx.font = "bold 48px Georgia, serif";
      ctx.fillText(cert.talent, W / 2, 750);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "italic 28px Georgia, serif";
      ctx.fillText(`"${cert.desc.slice(0, 95)}"`, W / 2, 835);

      const footY = 1140;
      ctx.fillStyle = "#ffffff";
      ctx.font = "italic 34px Georgia, serif";
      ctx.fillText("Shri Aalsi Prasad", 420, footY - 26);
      ctx.fillText("Madam Kal-Karenge", W - 420, footY - 26);

      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(230, footY);
      ctx.lineTo(610, footY);
      ctx.moveTo(W - 610, footY);
      ctx.lineTo(W - 230, footY);
      ctx.stroke();

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "22px sans-serif";
      ctx.fillText("Director of Nap Operations", 420, footY + 34);
      ctx.fillText("Chief Procrastination Officer", W - 420, footY + 34);

      ctx.fillStyle = "#eab308";
      ctx.beginPath();
      ctx.arc(W / 2, footY - 10, 74, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#291403";
      ctx.font = "bold 28px monospace";
      ctx.fillText("IDUT", W / 2, footY);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "20px monospace";
      ctx.fillText(`${cert.certNo} • ${cert.date}`, W / 2, footY + 95);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "italic 24px Georgia, serif";
      ctx.fillText("Your contribution to doing absolutely nothing will never be forgotten.", W / 2, 1315);

      ctx.save();
      ctx.translate(W - 310, 270);
      ctx.rotate(-0.24);
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 6;
      ctx.strokeRect(-185, -34, 370, 68);
      ctx.fillStyle = "#f43f5e";
      ctx.font = "900 24px sans-serif";
      ctx.fillText("100% USELESS APPROVED", 0, 9);
      ctx.restore();

      return canvas;
    }

    document.getElementById("download-png-btn").addEventListener("click", () => {
      playSfx("star");
      const cert = currentCert || readFormData(true);
      const canvas = buildCertificateCanvas(cert);
      const link = document.createElement("a");
      link.download = `certificate-of-uselessness-${cert.certNo}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("⬇️ PNG Certificate downloaded!");
    });

    document.getElementById("download-pdf-btn").addEventListener("click", () => {
      playSfx("star");
      const cert = currentCert || readFormData(true);
      if (window.jspdf && window.jspdf.jsPDF) {
        const canvas = buildCertificateCanvas(cert);
        const imgData = canvas.toDataURL("image/png");
        const pdf = new window.jspdf.jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
        pdf.addImage(imgData, "PNG", 0, 0, 297, 210);
        pdf.save(`certificate-of-uselessness-${cert.certNo}.pdf`);
        showToast("📄 PDF Certificate downloaded!");
      } else {
        showToast("🖨️ Opening Print-to-PDF dialog...");
        window.print();
      }
    });

    document.getElementById("share-cert-btn").addEventListener("click", async () => {
      playSfx("bhai");
      const cert = currentCert || readFormData(true);
      const shareText = `🏆 Official Announcement! ${cert.name} just got certified in "${cert.talent}" (${cert.level}) by the International Department of Useless Talents! Serial: ${cert.certNo}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: "Certificate of Uselessness", text: shareText });
          return;
        } catch {}
      }
      try {
        await navigator.clipboard.writeText(shareText);
        showToast("📤 Brag text copied! Paste it into your group chat.");
      } catch {
        showToast("⚠️ Unable to access clipboard.");
      }
    });

    document.getElementById("generate-another-btn").addEventListener("click", () => {
      playSfx("shuru");
      nameInput.value = "";
      descInput.value = "";
      feedbackBox.classList.add("hidden");
      form.scrollIntoView({ behavior: "smooth" });
      nameInput.focus();
    });

    function renderSavedCerts() {
      const grid = document.getElementById("saved-certs-grid");
      const badge = document.getElementById("saved-count-badge");
      const clearBtn = document.getElementById("clear-saved-btn");
      badge.textContent = savedCerts.length;

      if (!savedCerts.length) {
        clearBtn.classList.add("hidden");
        grid.innerHTML = `<div class="saved-card glass-card"><p style="margin:0;color:#94a3b8;">No certificates generated yet. Click "GENERATE OFFICIAL CERTIFICATE" above!</p></div>`;
        return;
      }

      clearBtn.classList.remove("hidden");
      grid.innerHTML = savedCerts
        .map(
          (c, idx) => `
          <article class="saved-card glass-card">
            <span class="pill-tag">${escapeHtml(c.certNo)} • ${c.score}%</span>
            <strong>${escapeHtml(c.name)}</strong>
            <small style="color:#f472b6;">${escapeHtml(c.talent)}</small>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <button class="btn btn-secondary btn-sm" type="button" data-load-idx="${idx}">Load</button>
              <button class="btn btn-danger-outline btn-sm" type="button" data-del-idx="${idx}">Delete</button>
            </div>
          </article>`
        )
        .join("");

      grid.querySelectorAll("[data-load-idx]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = savedCerts[Number(b.dataset.loadIdx)];
          if (!item) return;
          playSfx("wah");
          nameInput.value = item.name;
          talentSelect.value = item.talent;
          levelSelect.value = item.level;
          descInput.value = item.desc;
          renderCertificate(item);
          updateScoreUI({ score: item.score, tier: item.tier, note: "Reloaded from your dusty LocalStorage cabinet." });
          showToast(`📂 Loaded ${item.certNo}`);
        });
      });

      grid.querySelectorAll("[data-del-idx]").forEach((b) => {
        b.addEventListener("click", () => {
          playSfx("fart");
          savedCerts.splice(Number(b.dataset.delIdx), 1);
          saveStore(STORAGE.certs, savedCerts);
          renderSavedCerts();
        });
      });
    }

    document.getElementById("clear-saved-btn").addEventListener("click", () => {
      playSfx("fart");
      savedCerts = [];
      saveStore(STORAGE.certs, savedCerts);
      renderSavedCerts();
      showToast("🗑️ Saved history cleared.");
    });

    renderCertificate(readFormData(false));
    renderSavedCerts();
  }

  /* ------------------------------------------------------------------------
     9. USELESSGPT CHATBOT
     ------------------------------------------------------------------------ */
  function initUselessGPT() {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const box = document.getElementById("chat-messages");

    function getBotReply(q) {
      const low = q.toLowerCase();
      if (low.includes("successful") || low.includes("success")) return "First, close this website and go to sleep.";
      if (low.includes("motivation") || low.includes("motivate")) return "Motivation not found. Try again tomorrow.";
      if (low.includes("procrastinat")) return "I will answer tomorrow.";
      if (low.includes("intelligent") || low.includes("smart")) return "I am still searching for my intelligence.";
      if (low.includes("money") || low.includes("rich") || low.includes("paisa")) return "Bhai paisa hai kya? Even my server runs on free WiFi.";
      if (low.includes("exam") || low.includes("study")) return "Moye Moye! Sleep for 9 hours and hope the paper gets postponed.";
      const fallbacks = [
        "Chalta hai bhai! Whatever it is, don't stress.",
        "System Hang Ho Gaya. Please offer chai to reboot.",
        "Great question! Unfortunately, my brain is on lunch break.",
        "Have you tried ignoring the problem until it goes away?",
      ];
      return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    function addMsg(text, who) {
      const row = document.createElement("div");
      row.className = `chat-msg ${who}`;
      const bubble = document.createElement("div");
      bubble.className = "msg-bubble";
      bubble.textContent = text;
      row.appendChild(bubble);
      box.appendChild(row);
      box.scrollTop = box.scrollHeight;
    }

    function sendPrompt(text) {
      const clean = text.trim();
      if (!clean) return;
      playSfx("tech");
      addMsg(clean, "user");
      setTimeout(() => {
        addMsg(getBotReply(clean), "bot");
      }, 360);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendPrompt(input.value);
      input.value = "";
    });

    document.querySelectorAll(".prompt-chip").forEach((chip) => {
      chip.addEventListener("click", () => sendPrompt(chip.dataset.prompt));
    });

    document.getElementById("clear-chat-btn").addEventListener("click", () => {
      playSfx("crow");
      box.innerHTML = `<div class="chat-msg bot"><div class="msg-bubble">Chat cleared! Just like my memory before an exam.</div></div>`;
    });
  }

  /* ------------------------------------------------------------------------
     10. USELESS PEOPLE'S COURT
     ------------------------------------------------------------------------ */
  function initCourtroom() {
    const verdictBtn = document.getElementById("judge-verdict-btn");
    const gavel = document.getElementById("gavel-icon");
    const badge = document.getElementById("verdict-badge");
    const title = document.getElementById("verdict-title");
    const sentence = document.getElementById("verdict-sentence");

    verdictBtn.addEventListener("click", () => {
      const chosen = document.querySelector('input[name="crime"]:checked')?.value || "Sleeping during working hours";
      playSfx("tada");
      gavel.classList.remove("gavel-slam");
      void gavel.offsetWidth;
      gavel.classList.add("gavel-slam");

      badge.textContent = `CRIME: ${chosen.toUpperCase()}`;
      title.textContent = "GUILTY OF EXTREME USELESSNESS!";
      sentence.textContent = COURT_SENTENCES[chosen] || "Sentenced to eternal procrastination!";
    });
  }

  /* ------------------------------------------------------------------------
     11. USELESS HALL OF FAME & SECRET SURPRISES
     ------------------------------------------------------------------------ */
  function initHallAndSurprises() {
    const grid = document.getElementById("hof-grid");
    const salutes = loadStore(STORAGE.hofSalutes, {});

    function renderHof() {
      grid.innerHTML = HALL_RECORDS.map((r) => {
        const count = r.base + (salutes[r.id] || 0);
        return `
          <article class="hof-card glass-card">
            <div class="hof-emoji">${r.emoji}</div>
            <div class="hof-stat">${r.stat}</div>
            <div class="hof-label">${r.label}</div>
            <div class="hof-note">${r.note}</div>
            <button class="btn btn-secondary btn-sm" type="button" data-hof-id="${r.id}">👏 Salute (${count})</button>
          </article>`;
      }).join("");

      grid.querySelectorAll("[data-hof-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.hofId;
          salutes[id] = (salutes[id] || 0) + 1;
          saveStore(STORAGE.hofSalutes, salutes);
          playSfx("bhai");
          renderHof();
        });
      });
    }
    renderHof();

    // Secret 1: Logo 3 clicks
    let logoClicks = 0;
    const secretModal = document.getElementById("secret-modal");
    document.getElementById("brand-logo-btn").addEventListener("click", () => {
      logoClicks += 1;
      if (logoClicks >= 3) {
        logoClicks = 0;
        playSfx("tada");
        document.getElementById("secret-modal-title").textContent = "🕵️ TOP SECRET FILE UNLOCKED";
        document.getElementById("secret-modal-body").textContent =
          "Secret Memo #404: The Minister of Uselessness accidentally fell asleep on the keyboard in 2021 and nobody woke him up.";
        secretModal.classList.remove("hidden");
      }
    });
    document.getElementById("close-secret-modal").addEventListener("click", () => secretModal.classList.add("hidden"));

    // Secret 2: Chaos overlay (buzzer slam -> faaaa sound -> next chaos step)
    const chaosOverlay = document.getElementById("chaos-overlay");
    const heroBuzzer = document.getElementById("dont-click-hero-btn");
    const openChaos = () => {
      playSfx("faaaa");
      if (heroBuzzer) {
        heroBuzzer.classList.add("buzzer-pressed");
        setTimeout(() => heroBuzzer.classList.remove("buzzer-pressed"), 220);
      }
      setTimeout(() => {
        chaosOverlay.classList.remove("hidden");
        burstConfetti();
      }, 140);
    };
    heroBuzzer.addEventListener("click", openChaos);
    document.getElementById("tiny-dont-click-btn").addEventListener("click", openChaos);
    document.getElementById("close-chaos-btn").addEventListener("click", () => {
      stopComedySounds();
      chaosOverlay.classList.add("hidden");
    });

    // Secret 3: Fake System Crash Screen
    const crashOverlay = document.getElementById("crash-overlay");
    const openCrash = () => {
      playSfx("chicken");
      crashOverlay.classList.remove("hidden");
    };
    document.getElementById("trigger-crash-btn").addEventListener("click", openCrash);
    document.getElementById("footer-crash-btn").addEventListener("click", openCrash);
    document.getElementById("restart-crash-btn").addEventListener("click", () => {
      playSfx("tech");
      crashOverlay.classList.add("hidden");
      showToast("🔄 System rebooted! Still 0.01% productive.");
    });

    // Secret 4: Golden Button -> ULTIMATE USELESS LEGEND
    const legendBadge = document.getElementById("ultimate-legend-badge");
    if (loadStore(STORAGE.legend, false)) legendBadge.classList.remove("hidden");

    document.getElementById("secret-gold-btn").addEventListener("click", () => {
      saveStore(STORAGE.legend, true);
      legendBadge.classList.remove("hidden");
      playSfx("wah");
      burstConfetti();
      showToast("👑 TITLE AWARDED: ULTIMATE USELESS LEGEND!");
    });

    // Secret 5: Random harmless funny popup
    const popup = document.getElementById("random-popup");
    const dismiss = () => popup.classList.add("hidden");
    document.getElementById("dismiss-popup-btn").addEventListener("click", dismiss);
    document.getElementById("popup-yes-btn").addEventListener("click", () => {
      playSfx("wah");
      dismiss();
      showToast("😎 Respect! Honesty is the best uselessness.");
    });
    document.getElementById("popup-no-btn").addEventListener("click", () => {
      playSfx("crow");
      dismiss();
      showToast("🤫 Stay safe! Pretend this is an Excel sheet.");
    });
    setTimeout(() => {
      if (chaosOverlay.classList.contains("hidden") && crashOverlay.classList.contains("hidden")) {
        popup.classList.remove("hidden");
      }
    }, 40000);
  }

  /* ------------------------------------------------------------------------
     12. INITIALIZE APP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initAtmosphereAndNav();
    initReactionEngine();
    initInterview();
    initVerification();
    initRunawayPrank();
    initCertificateSystem();
    initUselessGPT();
    initCourtroom();
    initHallAndSurprises();
  });
})();
