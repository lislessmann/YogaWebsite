const translations = {
  de: {
    nav: { about: "Über mich", teaching: "Unterricht", contact: "Kontakt" },
    hero: {
      eyebrow: "Yoga in Hamburg",
      tagline: "Vinyasa, Yin & Atem — als Gastlehrerin in ausgewählten Studios in Hamburg."
    },
    classes: {
      eyebrow: "Was & wo ich unterrichte",
      heading: "Lass uns gemeinsam kreativ werden — für uns selbst.",
      cta: "Hier geht's zu 1:1- oder Gruppen-Yoga-Anfragen"
    },
    class1: {
      name: "Vinyasa",
      desc: "Wenn fließende Bewegungen sanft und kontrolliert ineinander übergehen — in bewusster Verbindung zu dem, was dein Körper wirklich braucht.",
      schedule: "Freitag, 7:00–8:00 · Yoga x Coffee Flow @luma.yogastudio"
    },
    class2: {
      desc: "Manchmal braucht unser Körper mehr Herausforderung: schnellere Bewegungen, um den Geist zu fokussieren, immer mit Aufmerksamkeit auf den Atem.",
      schedule: "Freitag, 8:30–9:30 · Morning Power Flow @luma.yogastudio"
    },
    class3: {
      desc: "Ein Flow, der kraftvolle Yang-Bewegung mit stillen Yin-Haltungen verbindet — Raum zum Loslassen, wo dein Körper es zulässt.",
      schedule: "Sonntag, 17:15–18:30 · Yang to Yin Flow @thehiveyoga.community"
    },
    quote: {
      text: "„Wenn fließende Bewegungen sanft und kontrolliert ineinander übergehen — in bewusster Verbindung zu dem, was dein Körper wirklich braucht.“",
      author: "— Lisa"
    },
    about: {
      eyebrow: "Über mich",
      heading: "Hallo, ich bin Lisa",
      body1: "Yoga ist für mich die Kunst, langsamer zu werden. Meine Stunden verbinden kraftvolle Bewegung mit echter Stille — Raum für das, was gerade ist.",
      body2: "Ich unterrichte als Gastlehrerin in kleinen Gruppen in ausgewählten Studios in Hamburg, mit viel Aufmerksamkeit für jede einzelne Person auf der Matte.",
      trainings: {
        heading: "Ausbildungen",
        item1: "Yang to Yin @ YogaBliss",
        item2: "Advanced Creative Vinyasa @ Sampoorna Nidra"
      },
      cta: "Kontakt aufnehmen"
    },
    contact: {
      eyebrow: "Kontakt",
      heading: "Kontaktiere mich",
      intro: "Ich freue mich, dass du hierher gefunden hast, und kann es kaum erwarten, dich auf deinem Weg zu einem glücklicheren, gesünderen Leben zu unterstützen. Egal ob du eine Stunde buchen oder einfach ein paar Fragen stellen möchtest — schreib mir gerne über das Formular.",
      form: {
        nameLabel: "Name",
        first: "Vorname",
        last: "Nachname",
        required: "(erforderlich)",
        email: "E-Mail",
        subject: "Betreff",
        message: "Nachricht",
        submit: "Absenden",
        success: "Danke für deine Nachricht! Ich melde mich bald bei dir."
      }
    },
    footer: { text: "Lisa Eßmann · Yoga in Hamburg", top: "Nach oben ↑" },
    meta: {
      title: "Lisa Eßmann — Yoga in Hamburg",
      description: "Lisa Eßmann unterrichtet Vinyasa, Power Vinyasa und Yang to Yin als Gastlehrerin in ausgewählten Studios in Hamburg."
    }
  },
  en: {
    nav: { about: "About", teaching: "Teaching", contact: "Contact" },
    hero: {
      eyebrow: "Yoga in Hamburg",
      tagline: "Vinyasa, Yin & Breath — guest classes in selected studios across Hamburg."
    },
    classes: {
      eyebrow: "What and where I teach",
      heading: "Let's get creative, together, for ourselves.",
      cta: "This way for 1:1 or group yoga session inquiries"
    },
    class1: {
      name: "Vinyasa",
      desc: "When fluid movements rinse into each other, slowly and controlled, in conscious connection to what your body truly needs.",
      schedule: "Friday, 7–8am · Yoga x Coffee Flow @luma.yogastudio"
    },
    class2: {
      desc: "Sometimes our body is craving more of a challenge — faster movements in order to focus the mind, with an ever staying attention on the breath.",
      schedule: "Friday, 8:30–9:30am · Morning Power Flow @luma.yogastudio"
    },
    class3: {
      desc: "A flow that blends powerful yang movement with quiet yin holds — space to let go, wherever your body allows.",
      schedule: "Sunday, 5:15–6:30pm · Yang to Yin Flow @thehiveyoga.community"
    },
    quote: {
      text: "“When fluid movements rinse into each other, slowly and controlled, in conscious connection to what your body truly needs.”",
      author: "— Lisa"
    },
    about: {
      eyebrow: "About",
      heading: "Hi, I'm Lisa",
      body1: "To me, yoga is the art of slowing down. My classes combine powerful movement with real stillness — space for whatever is present.",
      body2: "I teach as a guest instructor in small groups at selected studios across Hamburg, with close attention to every single person on the mat.",
      trainings: {
        heading: "Trainings",
        item1: "Yang to Yin @ YogaBliss",
        item2: "Advanced Creative Vinyasa @ Sampoorna Nidra"
      },
      cta: "Let's get in touch"
    },
    contact: {
      eyebrow: "Contact",
      heading: "Contact me",
      intro: "I'm so happy you've made it this far, and I can't wait to support you on your journey to a happier, healthier you. Whether you're ready to book a session or just have a few questions, feel free to reach out using the form below.",
      form: {
        nameLabel: "Name",
        first: "First Name",
        last: "Last Name",
        required: "(required)",
        email: "Email",
        subject: "Subject",
        message: "Message",
        submit: "Submit",
        success: "Thanks for your message! I'll get back to you soon."
      }
    },
    footer: { text: "Lisa Eßmann · Yoga in Hamburg", top: "Back to top ↑" },
    meta: {
      title: "Lisa Eßmann — Yoga in Hamburg",
      description: "Lisa Eßmann teaches Vinyasa, Power Vinyasa, and Yang to Yin as a guest instructor in selected studios across Hamburg."
    }
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.de;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = key.split(".").reduce((obj, k) => (obj ? obj[k] : undefined), dict);
    if (value !== undefined) el.textContent = value;
  });

  document.title = dict.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  localStorage.setItem("site-lang", lang);
}

const savedLang = localStorage.getItem("site-lang");
applyLanguage(savedLang === "en" ? "en" : "de");

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

const header = document.getElementById("siteHeader");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}
updateHeader();
window.addEventListener("scroll", updateHeader);

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.hidden = false;
  contactForm.reset();
});
