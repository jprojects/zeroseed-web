// Zero Seed — la web: idioma (español / inglés), vídeos y barra de arriba.

// Redes: pon aquí la dirección de cada cuenta. Sin dirección, sus botones no se enseñan.
const SOCIAL = {
  tiktok: "",   // p. ej. "https://www.tiktok.com/@zeroseed"
};

// El español está escrito en index.html; aquí, el inglés. Las claves son los data-i18n.
const EN = {
  nav_trailer: "Trailer",
  nav_game: "The game",
  nav_clips: "Clips",
  tagline: "Farm. Listen. Survive.",
  hero_pitch: "A pixel art farming game in a world full of zombies.<br>They can't see well… but they hear <em>everything</em>.",
  cta_trailer: "Watch the trailer",
  cta_tiktok: "Follow on TikTok",
  soon: "Coming soon to PC",
  about_title: "The world ended.<br>Your farm didn't.",
  about_1: "You arrive at an abandoned farm with a hoe, a handful of seeds and a radio that barely works. By day you till, water and harvest. When the siren sounds, it's time to lock yourself in.",
  about_2: "The zombies in <strong>Zero Seed</strong> can barely see, but they hear every step, every shot and every swing of the shovel. Running, shooting or coughing at the wrong time can bring the whole area down on you.",
  about_3: "And something else grows under the soil: a fungus that makes your crops thrive like never before… and that can infect you too.",
  features_title: "What's in Zero Seed",
  f_farm_t: "Farm",
  f_farm: "Potatoes, tomatoes, wheat, pumpkins… Water, fertilize, raise chickens and cook what you grow. And don't forget to eat and drink: hungry or thirsty, you won't recover from anything.",
  f_noise_t: "Listen",
  f_noise: "Everything makes noise, and noise travels. Tiptoe, use the knife instead of the pistol and, if all else fails, throw a flare to lure them away.",
  f_night_t: "Survive the night",
  f_night: "More of them come every night, and some nights a horde comes. Reinforce the fences, set traps and lanterns… and pray the Colossus doesn't show up.",
  f_fungus_t: "The fungus",
  f_fungus: "Fertilize with what the zombies leave behind and the soil gets infected: bigger harvests and mutant crops that glow, stink or explode. But the fungus doesn't stay in the field.",
  f_town_t: "The town",
  f_town: "A handful of survivors holds out behind a barricade. Each one has their own story, their own requests and their favourite gifts. Win their friendship and doors will open… some of them literally.",
  f_explore_t: "Explore",
  f_explore: "The looted supermarket, the swamp, the coast, the old forest, a pitch-dark mine… Fish, scavenge, fight and get back before nightfall. Or don't come back.",
  clips_title: "Clips",
  clips_sub: "Little bits of the game, just as it plays.",
  c_no_noise: "Don't make a sound",
  c_cough: "The cough",
  c_fungus: "The fungus",
  c_horde: "Horde night",
  c_mine: "The old mine",
  c_fishing: "Fishing",
  c_town: "The town",
  follow_title: "Zero Seed is in development",
  follow_text: "There's something new every week. Follow along and watch it grow.",
  made_with: "Made with Godot.",
  credits_title: "Art and sound credits",
  credits_audio: "Music and sound effects: <a href=\"https://pixabay.com\">Pixabay</a>",
};

const TITLES = {
  es: "Zero Seed — Cultiva. Escucha. Sobrevive.",
  en: "Zero Seed — Farm. Listen. Survive.",
};

// Guarda el español de la página para poder volver a él.
const ES = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  ES[el.dataset.i18n] = el.innerHTML;
});

function setLang(lang) {
  const texts = lang === "en" ? EN : ES;
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = texts[el.dataset.i18n];
    if (text !== undefined) el.innerHTML = text;
  });
  document.querySelectorAll("video[data-clip]").forEach((video) => {
    const clip = video.dataset.clip;
    const src = `assets/video/${clip}_${lang}.mp4`;
    if (video.getAttribute("src") === src) return;
    video.pause();
    video.poster = `assets/video/${clip}_${lang}.png`;
    video.setAttribute("src", src);
    video.load();
  });
  document.querySelectorAll("img.lang-img").forEach((img) => {
    img.src = img.dataset["src" + (lang === "en" ? "En" : "Es")];
  });
  document.querySelectorAll(".lang button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (e) { /* sin almacenamiento: da igual */ }
}

function initialLang() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* nada */ }
  if (saved === "es" || saved === "en") return saved;
  // Español (y catalán, gallego, euskera…: quien está en España) en español; el resto, en inglés.
  const langs = navigator.languages || [navigator.language || "es"];
  return langs.some((l) => /^(es|ca|gl|eu)\b/i.test(l)) ? "es" : "en";
}

document.querySelectorAll(".lang button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

// Redes.
document.querySelectorAll("[data-social]").forEach((link) => {
  const url = SOCIAL[link.dataset.social];
  if (url) link.href = url;
});

// Un solo vídeo a la vez.
const videos = document.querySelectorAll("video");
videos.forEach((video) => {
  video.addEventListener("play", () => {
    videos.forEach((other) => { if (other !== video) other.pause(); });
  });
});

// El logotipo pequeño de la barra sale al pasar la portada.
const bar = document.querySelector(".bar");
const hero = document.querySelector(".hero");
new IntersectionObserver(([entry]) => {
  bar.classList.toggle("scrolled", !entry.isIntersecting);
}, { rootMargin: "-80px 0px 0px 0px" }).observe(hero);

setLang(initialLang());
