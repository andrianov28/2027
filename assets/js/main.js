(() => {
  "use strict";

  const STORAGE_KEY = "shar-2027-v1";
  const SOUND_KEY = "shar-2027-sound";
  const MAX_ATTEMPTS = 3;
  const REVEAL_DELAY = 1050;

  const PREDICTIONS = [
    {
      key: "Тёплые люди",
      text: "В 2027 году рядом с вами станет больше своих. Не откладывайте короткое «как ты?» – именно из таких сообщений вырастет одна из главных опор года."
    },
    {
      key: "Смелый шаг",
      text: "То, что вы давно откладывали, в 2027-м окажется проще, чем казалось. Хватит одного честного шага, чтобы дело наконец сдвинулось с места."
    },
    {
      key: "Дом, где светло",
      text: "Ваш дом в 2027-м станет местом силы. Особенно хорошо в нём будут удаваться тихие вечера, долгие разговоры и встречи без повода."
    },
    {
      key: "Дорога в радость",
      text: "Год щедро одарит вас впечатлениями. Даже небольшая поездка или незнакомый маршрут выходного дня вернут ощущение, что мир большой и добрый."
    },
    {
      key: "Своё дело",
      text: "Одно из ваших умений в 2027-м заметят и попросят повторить. Не скромничайте: у вас есть всё, чтобы сделать это своим маленьким делом."
    },
    {
      key: "Вкус к жизни",
      text: "В 2027-м вы снова удивитесь, как много вокруг интересного. Разрешите себе одно «хочу» без чувства вины – и год ответит взаимностью."
    },
    {
      key: "Свой ритм",
      text: "Год станет спокойнее, когда вы перестанете гнаться за чужим темпом. В 2027-м ваша сила – в умении вовремя выдохнуть и выбрать своё."
    },
    {
      key: "Добрая весть",
      text: "В 2027 году к вам придёт новость, которая заставит улыбнуться. Возможно, она будет связана с человеком, о котором вы давно вспоминали."
    },
    {
      key: "Новое «да»",
      text: "В 2027-м стоит чаще говорить «да» неожиданным предложениям. Одно из них станет тем самым, после которого вы порадуетесь своей смелости."
    },
    {
      key: "Творческая искра",
      text: "В 2027-м вам захочется что-то создать: текст, пирог, сад, картину или целый проект. Не оценивайте результат – просто начните, и азарт догонит."
    },
    {
      key: "Без масок",
      text: "Отношения станут теплее там, где вы позволите себе быть собой. Один честный разговор в 2027-м способен подарить целую новую степень близости."
    },
    {
      key: "Запасы",
      text: "Небольшие регулярные шаги в 2027-м окажутся сильнее больших рывков. Одна полезная привычка – копить, учиться или откладывать на мечту – к концу года приятно удивит."
    },
    {
      key: "Лёгкость в делах",
      text: "Многое будет получаться как бы само собой, если вы перестанете всё контролировать. Просите о помощи, доверяйте и делегируйте – дела пойдут веселее."
    },
    {
      key: "Тёплое письмо",
      text: "В 2027 году вам особенно пригодятся слова поддержки – и свои, и чужие. Не стесняйтесь первым написать тому, по кому скучаете: ответ вас согреет."
    },
    {
      key: "Здоровый интерес",
      text: "Тело скажет вам спасибо за движение в удовольствие. Начните с прогулки, танцев или десяти минут растяжки – и не заметите, как втянетесь."
    },
    {
      key: "Ясный выбор",
      text: "Там, где раньше вы сомневались, в 2027-м появится ясность. Когда придёт ответ, не спорьте с ним – он будет в вашу пользу."
    },
    {
      key: "Маленькие радости",
      text: "Счастье в 2027-м будет приходить небольшими порциями: кофе в тишине, солнце на стене, смех в трубке. Замечайте эти минуты – они сложатся в очень хороший год."
    },
    {
      key: "Смелость просить",
      text: "Вам будет легче получать нужное, если вы решитесь попросить. Мир любит конкретные запросы: сформулируйте желание точно и не занижайте планку."
    },
    {
      key: "Уютная пауза",
      text: "Пауза в 2027-м станет вашим союзником. Отдых не отнимет у вас время, а вернёт силы для чего-то большего."
    },
    {
      key: "Новая версия себя",
      text: "В 2027-м вам предстоит приятное знакомство – с новой версией себя. Она окажется спокойнее, смелее и добрее, чем вы думаете."
    },
    {
      key: "Щедрый обмен",
      text: "Добро, которое вы делаете, начнёт возвращаться – иногда самыми неожиданными способами. Помогайте другим, но не забывайте помогать и себе."
    },
    {
      key: "Своя сцена",
      text: "В 2027-м у вас появится шанс показать то, что умеете. Не прячьте талант в стол: ваши слова и дела могут вдохновить кого-то рядом."
    },
    {
      key: "Ясное утро",
      text: "Утро в 2027 году перестанет быть борьбой. Вы найдёте свой способ начинать день так, чтобы хотелось вставать, – и это изменит многое."
    },
    {
      key: "Верный друг",
      text: "Рядом с вами станет больше надёжности. Дружба, которая выдержала проверку временем, в 2027-м станет ещё одной причиной улыбаться."
    },
    {
      key: "Новое умение",
      text: "В 2027-м вы освоите то, на что раньше не хватало времени. Учитесь маленькими шагами – и уже к лету удивитесь своему прогрессу."
    },
    {
      key: "Лёгкий старт",
      text: "Начинание, которое вы откладывали, пойдёт легче, чем ожидалось. Главное – разрешить себе начать неидеально."
    },
    {
      key: "Больше смеха",
      text: "В 2027-м в вашей жизни станет больше поводов для смеха. Один из них – история, которую вы будете рассказывать за новогодним столом ещё несколько лет."
    },
    {
      key: "Тихая уверенность",
      text: "Вы перестанете оглядываться на чужое мнение. Внутри станет тише и увереннее – и решения начнут даваться легче."
    },
    {
      key: "Полезная встреча",
      text: "В 2027 году судьба сведёт вас с человеком, который скажет нужные слова в нужный момент. Будьте открыты к новым знакомствам."
    },
    {
      key: "Второй шанс",
      text: "Одно из ваших давних желаний получит второй шанс. Вернитесь к нему в 2027-м – на этот раз оно ближе, чем кажется."
    }
  ];

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const $ = (selector, root = document) => root.querySelector(selector);

  const els = {
    button: $("#predict-btn"),
    buttonLabel: $("#predict-label"),
    attemptsText: $("#attempts-text"),
    attempts: Array.from(document.querySelectorAll(".attempt")),
    prediction: $("#prediction"),
    predictionLabel: $("#prediction-label"),
    predictionKey: $("#prediction-key"),
    predictionText: $("#prediction-text"),
    orbStage: $("#orb-stage"),
    orbShake: $("#orb-shake"),
    orb: $("#orb"),
    orbTilt: $("#orb-tilt"),
    soundToggle: $("#sound-toggle"),
    hero: $(".hero")
  };

  /* ------------------------------------------------------------------------
     Хранилище
     ------------------------------------------------------------------------ */

  const store = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (error) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (error) { /* приватный режим */ }
    }
  };

  function loadState() {
    try {
      const raw = JSON.parse(store.get(STORAGE_KEY) || "null");
      if (raw && Array.isArray(raw.used)) {
        const used = [...new Set(raw.used)]
          .filter((n) => Number.isInteger(n) && n >= 0 && n < PREDICTIONS.length)
          .slice(0, MAX_ATTEMPTS);
        const current = Number.isInteger(raw.current) && used.includes(raw.current)
          ? raw.current
          : (used.length ? used[used.length - 1] : null);
        return { used, current };
      }
    } catch (error) { /* повреждённые данные – начинаем заново */ }
    return { used: [], current: null };
  }

  let state = loadState();
  let busy = false;
  let soundOn = store.get(SOUND_KEY) !== "off";
  let snow = null;

  function saveState() {
    store.set(STORAGE_KEY, JSON.stringify(state));
  }

  function attemptsLeft() {
    return MAX_ATTEMPTS - state.used.length;
  }

  function randomIndex(count) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buffer = new Uint32Array(1);
      const limit = Math.floor(0xFFFFFFFF / count) * count;
      let value = 0;
      do {
        window.crypto.getRandomValues(buffer);
        value = buffer[0];
      } while (value >= limit);
      return value % count;
    }
    return Math.floor(Math.random() * count);
  }

  function pickPrediction() {
    const available = PREDICTIONS
      .map((_, index) => index)
      .filter((index) => !state.used.includes(index));
    if (!available.length) return null;
    return available[randomIndex(available.length)];
  }

  /* ------------------------------------------------------------------------
     Звук: мягкий шорох снега и звон при появлении предсказания
     ------------------------------------------------------------------------ */

  const Sound = {
    ctx: null,
    context() {
      if (!soundOn) return null;
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return null;
        if (!this.ctx) this.ctx = new AudioCtor();
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
        return this.ctx;
      } catch (error) {
        return null;
      }
    },
    tone(frequency, at, duration, gain, type = "sine", detune = 0) {
      const ctx = this.ctx;
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, at);
      if (detune) osc.detune.setValueAtTime(detune, at);
      amp.gain.setValueAtTime(0.0001, at);
      amp.gain.exponentialRampToValueAtTime(gain, at + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      osc.connect(amp).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + duration + 0.06);
    },
    shake() {
      const ctx = this.context();
      if (!ctx) return;
      const now = ctx.currentTime;
      const duration = 0.95;
      const length = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let smooth = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        smooth = (smooth + 0.05 * white) / 1.05;
        const envelope = Math.sin(Math.PI * (i / length));
        data[i] = smooth * 4.2 * envelope;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.85;
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1450, now + duration);
      const amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.exponentialRampToValueAtTime(0.055, now + 0.2);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      source.connect(filter).connect(amp).connect(ctx.destination);
      source.start(now);
      source.stop(now + duration + 0.05);
      this.tone(196, now, 0.4, 0.028, "sine");
    },
    chime() {
      const ctx = this.context();
      if (!ctx) return;
      const now = ctx.currentTime + 0.04;
      const notes = [
        [523.25, 0],
        [659.25, 0.09],
        [783.99, 0.18],
        [1046.5, 0.28],
        [1318.51, 0.4]
      ];
      notes.forEach(([frequency, offset], index) => {
        this.tone(frequency, now + offset, 1.55 - index * 0.07, 0.05 - index * 0.004, "sine");
        this.tone(frequency * 2, now + offset, 0.8, 0.011, "sine");
        this.tone(frequency, now + offset, 1.1, 0.011, "triangle", 6);
      });
    },
    click() {
      const ctx = this.context();
      if (!ctx) return;
      this.tone(783.99, ctx.currentTime, 0.28, 0.03, "sine");
    }
  };

  function renderSound() {
    if (!els.soundToggle) return;
    els.soundToggle.setAttribute("aria-pressed", String(soundOn));
    els.soundToggle.setAttribute("aria-label", soundOn ? "Звук включён – выключить" : "Звук выключен – включить");
    els.soundToggle.title = soundOn ? "Выключить звук" : "Включить звук";
  }

  /* ------------------------------------------------------------------------
     Снег внутри шара
     ------------------------------------------------------------------------ */

  class OrbSnow {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.reduced = prefersReduced.matches;
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.time = 0;
      this.last = 0;
      this.raf = 0;
      this.running = false;
      this.flakes = [];
      this.dust = [];
      if (!this.ctx) return;

      this.tick = this.tick.bind(this);
      this.resize = this.resize.bind(this);
      this.createParticles();

      if ("ResizeObserver" in window) {
        this.observer = new ResizeObserver(this.resize);
        this.observer.observe(this.canvas);
      }
      window.addEventListener("resize", this.resize, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.stop();
        else this.start();
      });
      if (typeof prefersReduced.addEventListener === "function") {
        prefersReduced.addEventListener("change", (event) => {
          this.reduced = event.matches;
          if (this.reduced) {
            this.stop();
            this.draw();
          } else {
            this.start();
          }
        });
      }
      this.resize();
    }

    createParticles() {
      for (let i = 0; i < 74; i += 1) {
        const depth = Math.random();
        this.flakes.push({
          x: Math.random(),
          y: Math.random(),
          size: 0.7 + depth * 2.1,
          speed: 0.013 + depth * 0.035,
          sway: 0.006 + Math.random() * 0.014,
          phase: Math.random() * Math.PI * 2,
          swaySpeed: 0.4 + Math.random() * 0.8,
          alpha: 0.3 + depth * 0.55,
          twinkle: Math.random() * Math.PI * 2,
          depth,
          ox: 0, oy: 0, vx: 0, vy: 0
        });
      }
      for (let i = 0; i < 20; i += 1) {
        const depth = Math.random();
        this.dust.push({
          x: Math.random(),
          y: Math.random() * 0.78,
          size: 0.7 + depth * 0.9,
          speed: 0,
          sway: 0.008 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2,
          swaySpeed: 0.25 + Math.random() * 0.5,
          alpha: 0.25 + Math.random() * 0.42,
          twinkle: Math.random() * Math.PI * 2,
          depth,
          ox: 0, oy: 0, vx: 0, vy: 0
        });
      }
    }

    resize() {
      if (!this.ctx) return;
      const rect = this.canvas.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (width === this.w && height === this.h && dpr === this.dpr) return;
      this.w = width;
      this.h = height;
      this.dpr = dpr;
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.reduced) this.draw();
    }

    start() {
      if (this.reduced || this.running || !this.ctx) return;
      this.running = true;
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }

    stop() {
      this.running = false;
      cancelAnimationFrame(this.raf);
    }

    burst() {
      if (this.reduced) return;
      for (const particle of [...this.flakes, ...this.dust]) {
        particle.vx += (Math.random() - 0.5) * 1.9;
        particle.vy -= 0.28 + Math.random() * 0.72;
      }
    }

    step(particle, dt, falling) {
      if (falling) {
        particle.y += particle.speed * dt;
        if (particle.y > 1.08) {
          particle.y = -0.08;
          particle.x = Math.random();
          particle.ox = 0;
          particle.oy = 0;
          particle.vx *= 0.3;
          particle.vy *= 0.3;
        }
      }
      particle.ox += particle.vx * dt;
      particle.oy += particle.vy * dt;
      const drag = Math.exp(-dt * 2.0);
      particle.vx *= drag;
      particle.vy *= drag;
      const home = Math.exp(-dt * 0.5);
      particle.ox *= home;
      particle.oy *= home;
    }

    tick(now) {
      if (!this.running) return;
      const dt = Math.min((now - this.last) / 1000, 0.034);
      this.last = now;
      this.time += dt;
      for (const particle of this.flakes) this.step(particle, dt, true);
      for (const particle of this.dust) this.step(particle, dt, false);
      this.draw();
      this.raf = requestAnimationFrame(this.tick);
    }

    draw() {
      const ctx = this.ctx;
      if (!ctx || !this.w || !this.h) return;
      ctx.clearRect(0, 0, this.w, this.h);
      const t = this.time;
      const w = this.w;
      const h = this.h;
      const scale = Math.max(0.62, w / 560);

      for (const p of this.flakes) {
        const x = (p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway + p.ox) * w;
        const y = (p.y + p.oy) * h;
        if (y < -12 || y > h + 12) continue;
        const radius = p.size * scale;
        const alpha = p.alpha * (0.82 + 0.18 * Math.sin(t * 1.3 + p.twinkle));
        if (p.depth > 0.62) {
          ctx.beginPath();
          ctx.arc(x, y, radius * 2.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(208, 237, 250, ${(alpha * 0.13).toFixed(3)})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 251, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (const p of this.dust) {
        const x = (p.x + Math.sin(t * p.swaySpeed + p.phase) * p.sway + p.ox) * w;
        const y = (p.y + Math.cos(t * p.swaySpeed * 0.7 + p.phase) * 0.018 + p.oy) * h;
        const radius = p.size * scale * (0.85 + 0.25 * Math.sin(t * 1.4 + p.twinkle));
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.35, radius), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 213, 138, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    }
  }

  /* ------------------------------------------------------------------------
     Звёзды и снег за окном
     ------------------------------------------------------------------------ */

  function createSky() {
    const starBox = $(".sky-stars");
    const snowBox = $(".sky-snow");
    if (!starBox || !snowBox) return;

    const narrow = window.innerWidth < 720;
    const starFragment = document.createDocumentFragment();
    const starCount = narrow ? 30 : 46;
    for (let i = 0; i < starCount; i += 1) {
      const star = document.createElement("i");
      const size = Math.random() < 0.16 ? 3 : (Math.random() < 0.5 ? 2 : 1.5);
      star.style.left = `${(1 + Math.random() * 97.5).toFixed(2)}%`;
      star.style.top = `${(1 + Math.random() * 97).toFixed(2)}%`;
      star.style.setProperty("--s", `${size}px`);
      star.style.setProperty("--o", (0.24 + Math.random() * 0.5).toFixed(2));
      star.style.setProperty("--dur", `${(3.5 + Math.random() * 4).toFixed(2)}s`);
      star.style.setProperty("--delay", `${(-Math.random() * 6).toFixed(2)}s`);
      if (Math.random() < 0.22) star.style.setProperty("--c", "#F6D48E");
      starFragment.appendChild(star);
    }
    starBox.appendChild(starFragment);

    if (prefersReduced.matches) return;

    const snowFragment = document.createDocumentFragment();
    const snowCount = narrow ? 14 : 24;
    for (let i = 0; i < snowCount; i += 1) {
      const flake = document.createElement("i");
      const size = 1.5 + Math.random() * 3;
      const xPct = narrow ? 4 + Math.random() * 74 : 5 + Math.random() * 80;
      const drift = (Math.random() - 0.5) * (narrow ? 60 : 120);
      flake.style.setProperty("--x", `${xPct.toFixed(2)}%`);
      flake.style.setProperty("--size", `${size.toFixed(1)}px`);
      flake.style.setProperty("--dur", `${(14 + Math.random() * 16).toFixed(1)}s`);
      flake.style.setProperty("--delay", `${(-Math.random() * 28).toFixed(1)}s`);
      flake.style.setProperty("--drift", `${drift.toFixed(0)}px`);
      flake.style.setProperty("--o", (0.2 + Math.random() * 0.38).toFixed(2));
      snowFragment.appendChild(flake);
    }
    snowBox.appendChild(snowFragment);
  }

  /* ------------------------------------------------------------------------
     Интерфейс
     ------------------------------------------------------------------------ */

  function renderAttempts() {
    const left = attemptsLeft();
    els.attempts.forEach((star, index) => {
      star.classList.toggle("is-used", index >= left);
    });
    if (!els.attemptsText) return;
    if (left === 3) els.attemptsText.textContent = "Можно спросить 3 раза";
    else if (left === 2) els.attemptsText.textContent = "Осталось ещё 2 попытки";
    else if (left === 1) els.attemptsText.textContent = "Осталась последняя попытка";
    else els.attemptsText.textContent = "Все три предсказания ваши";
  }

  function renderButton() {
    const left = attemptsLeft();
    const ready = !busy && left > 0;
    if (els.button) {
      els.button.disabled = !ready;
      els.button.classList.toggle("is-busy", busy);
      els.button.setAttribute("aria-busy", String(busy));
    }
    if (els.buttonLabel) {
      if (busy) els.buttonLabel.textContent = "Шар думает…";
      else if (left === 0) els.buttonLabel.textContent = "Все предсказания получены";
      else if (left === 2) els.buttonLabel.textContent = "Ещё одно предсказание";
      else if (left === 1) els.buttonLabel.textContent = "Последнее предсказание";
      else els.buttonLabel.textContent = "Получить предсказание";
    }
    if (els.orbStage) {
      els.orbStage.classList.toggle("is-ready", ready);
      els.orbStage.classList.toggle("is-locked", left === 0);
    }
    if (els.orbShake) els.orbShake.title = ready ? "Потрясти шар" : "";
  }

  function showPrediction(index) {
    const item = PREDICTIONS[index];
    if (!item || !els.prediction) return;
    els.prediction.classList.remove("is-visible");
    void els.prediction.offsetWidth;
    els.prediction.classList.add("is-visible");
    els.predictionLabel.textContent = `Предсказание на 2027 год · ${state.used.length} из ${MAX_ATTEMPTS}`;
    els.predictionKey.textContent = item.key;
    els.predictionText.textContent = item.text;
  }

  function requestPrediction() {
    if (busy || attemptsLeft() <= 0) return;

    busy = true;
    renderButton();

    if (els.orbShake && !prefersReduced.matches) {
      els.orbShake.classList.remove("is-shaking");
      void els.orbShake.offsetWidth;
      els.orbShake.classList.add("is-shaking");
      window.setTimeout(() => els.orbShake.classList.remove("is-shaking"), 1120);
    }

    if (snow) snow.burst();
    Sound.shake();

    const delay = prefersReduced.matches ? 450 : REVEAL_DELAY;

    window.setTimeout(() => {
      const index = pickPrediction();
      busy = false;

      if (index === null) {
        renderAttempts();
        renderButton();
        return;
      }

      state.used.push(index);
      state.current = index;
      saveState();

      showPrediction(index);
      renderAttempts();
      renderButton();
      Sound.chime();

      if (els.prediction && typeof els.prediction.scrollIntoView === "function") {
        window.requestAnimationFrame(() => {
          els.prediction.scrollIntoView({
            behavior: prefersReduced.matches ? "auto" : "smooth",
            block: "nearest"
          });
        });
      }
    }, delay);
  }

  /* ------------------------------------------------------------------------
     Лёгкий наклон шара за курсором
     ------------------------------------------------------------------------ */

  function initTilt() {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!els.hero || !els.orbTilt || !finePointer.matches || prefersReduced.matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      els.orbTilt.style.setProperty("--tilt-x", `${(-targetY * 3.4).toFixed(2)}deg`);
      els.orbTilt.style.setProperty("--tilt-y", `${(targetX * 4.2).toFixed(2)}deg`);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    els.hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || window.innerWidth <= 900) return;
      const rect = els.hero.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      schedule();
    });

    els.hero.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      schedule();
    });
  }

  /* ------------------------------------------------------------------------
     Запуск
     ------------------------------------------------------------------------ */

  createSky();
  renderSound();
  initTilt();

  const orbCanvas = $("#orb-snow");
  if (orbCanvas) {
    snow = new OrbSnow(orbCanvas);
    snow.start();
  }

  if (state.current !== null && state.used.length > 0) {
    showPrediction(state.current);
  }
  renderAttempts();
  renderButton();

  if (els.button) els.button.addEventListener("click", requestPrediction);
  if (els.orb) {
    els.orb.addEventListener("click", () => {
      if (!busy && attemptsLeft() > 0) requestPrediction();
    });
  }

  if (els.soundToggle) {
    els.soundToggle.addEventListener("click", () => {
      soundOn = !soundOn;
      store.set(SOUND_KEY, soundOn ? "on" : "off");
      renderSound();
      if (soundOn) Sound.click();
    });
  }
})();
