/*
 * Homepage: language switch and photo fallbacks.
 * The header and phone menu are handled by nav.js (shared with the legal pages).
 *
 * German texts live in index.html only. On load they are read from the page into `de`,
 * so this file only holds the English texts.
 */

const en = {
  nav: { classes: "classes", about: "about me", contact: "contact" },
  ui: {
    logoAlt: "Yoga by Lis, back to top",
    mainNav: "Main navigation",
    legalNav: "Legal",
    quote: "Quote",
    toClasses: "Go to the classes",
    toContact: "Go to contact"
  },
  hero: {
    eyebrow: "Yoga teaching Hamburg",
    tagline: "I love filling a room with warmth and energy together, through creative movement and deep breaths.",
    cta: "find out more",
    alt: "Lisa Eßmann in a flowing yoga pose with one arm raised"
  },
  classes: {
    eyebrow: "What and where I teach",
    heading: "creative, soulful flows, with you",
    note: "* All levels, bookable directly via the studio websites or via various sports clubs (e.g. Wellpass, Urban Sports Club).",
    cta: "let's connect"
  },
  class1: {
    name: "Vinyasa",
    desc: "A practice where movements melt into one another, slow and controlled, always guided by your breath and in conscious connection to what your body and soul truly need.",
    schedule: "Fri 08:30–09:30 | Morning Power Flow | DE",
    place: "Luma Yoga Studio (Hamburg)",
    alt: "Lisa in a powerful movement with her arms raised"
  },
  class2: {
    name: "Yang to Yin",
    desc: "A flow that melts powerful yang movement into quiet yin holds, because once we have built some heat and found our focus, it becomes so much easier to soften.",
    schedule: "Sun 17:30–18:30 | Yang to Yin Flow | DE",
    place: "The Hive Community (Hamburg)",
    alt: "Lisa lying relaxed on her yoga mat in the sun"
  },
  class3: {
    name: "Coffee Flow",
    desc: "Sharing what we love most: a calm flow, followed by a good coffee and real conversations with the people who just shared their practice and energy with you.",
    schedule: "Fri 07:00–08:00 | Yoga x Coffee Flow | DE",
    place: "Luma Yoga Studio (Hamburg)",
    alt: "Two women hugging after a yoga class"
  },
  quote: {
    text: "“When you soften, when you let go, you can begin to notice what your body and soul truly need. The art of flowing, the art of becoming, the art of being. In a world that so often tells you who and what to be, the mat can be your place to simply be yourself.”",
    author: "by Lisa"
  },
  about: {
    eyebrow: "About me",
    heading: "hi, I'm Lisa",
    alt: "Lisa Eßmann meditating on the beach",
    body1: "In my classes, I want you to learn more about yourself, to listen more deeply and to appreciate what is already there. But most of all, I want you to feel at home. For me, yoga has always meant arriving and settling in. My mat is my home, no matter where I am in the world or in my head. It gives me the time and space to turn inwards and focus on what is here, instead of looking back or ahead. That is exactly what I want to share with you.",
    body2: "My classes are a space I hold for us: filled with love, warm energy, and a lot of awareness. I try to create flows that offer everyone a place to land, in every body and every soul, sometimes with more powerful elements, sometimes with more challenging ones, but always with some breathwork to calm down and build a shared energy.",
    body3: "I have been teaching in Hamburg for more than two years as a 500+ hour certified yoga teacher. Right now I mostly teach group classes, and I am also happy to offer private sessions, tailored to you and arranged individually.",
    trainings: {
      headline: "where I learned",
      item1: { title: "200h Yang to Yin", place: "Yoga Bliss (Indonesia, Nusa Lembongan)" },
      item2: { title: "300h Advanced Creative Vinyasa", place: "Sampoorna (India, Goa)" },
      item3: { title: "30h Hands-On Adjustments and Massage", place: "w/ Mathieu Boldron (Hamburg)" }
    }
  },
  contact: {
    eyebrow: "Contact",
    heading: "just drop me a line",
    intro: "Whatever it is, a question, a private session, a collaboration or simply a hello: you can reach me by email or on Instagram, and I will get back to you as soon as I can.",
    byEmail: "by email:",
    byInstagram: "or on Instagram:"
  },
  footer: { text: "Lisa Marie Eßmann", imprint: "Imprint", privacy: "Privacy policy", top: "Back to top ↑" },
  meta: {
    title: "Yoga by Lis — Lisa Eßmann, yoga in Hamburg",
    description: "Lisa Eßmann teaches Vinyasa, Yang to Yin and Coffee Flow in Hamburg: a space for creative movement, deep breaths and a little sunshine."
  }
};

/* ---------- helpers ---------- */

// localStorage can throw (e.g. when the browser blocks all site data); never let that stop the page
const storage = {
  get(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
};

function lookup(dict, key) {
  return key.split(".").reduce((obj, k) => (obj ? obj[k] : undefined), dict);
}

function store(dict, key, value) {
  const parts = key.split(".");
  const last = parts.pop();
  const target = parts.reduce((obj, k) => (obj[k] = obj[k] || {}), dict);
  if (target[last] === undefined) target[last] = value;
}

// "alt:hero.alt; aria-label:ui.x" → [["alt", "hero.alt"], ["aria-label", "ui.x"]]
function attrPairs(el) {
  return el.dataset.i18nAttr.split(";").map((pair) => pair.split(":").map((s) => s.trim())).filter((p) => p.length === 2);
}

/* ---------- German texts, read from the page ---------- */

const de = {};
document.querySelectorAll("[data-i18n]").forEach((el) => store(de, el.dataset.i18n, el.textContent.trim()));
document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
  attrPairs(el).forEach(([attr, key]) => store(de, key, el.getAttribute(attr) || ""));
});
store(de, "meta.title", document.title);
const metaDesc = document.querySelector('meta[name="description"]');
store(de, "meta.description", metaDesc ? metaDesc.content : "");

let currentLang = "de";

function t(key) {
  const value = lookup(currentLang === "en" ? en : de, key);
  return typeof value === "string" ? value : lookup(de, key);
}

/* ---------- language switch ---------- */

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "de";
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = t(el.dataset.i18n);
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    attrPairs(el).forEach(([attr, key]) => {
      const value = t(key);
      if (typeof value === "string") el.setAttribute(attr, value);
    });
  });

  document.title = t("meta.title");
  if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  storage.set("site-lang", currentLang);
  // nav.js listens to update the menu button label
  document.dispatchEvent(new CustomEvent("site:langchange"));
}

applyLanguage(storage.get("site-lang") === "en" ? "en" : "de");

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

/* ---------- photo fallback: a missing photo leaves the brand gradient instead of a broken icon ---------- */

document.querySelectorAll(".hero-photo img, .class-photo img, .about-photo img").forEach((img) => {
  const drop = () => (img.closest("picture") || img).remove();
  if (img.complete && img.naturalWidth === 0 && img.currentSrc) drop();
  else img.addEventListener("error", drop);
});
