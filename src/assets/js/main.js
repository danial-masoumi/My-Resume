function setSkillsEvents() {
  const skills = document.querySelector("#skills");

  if (skills) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document.querySelectorAll(".progress-ring").forEach((ring) => {
              const progress = ring.dataset.progress;
              ring.style.strokeDashoffset = 100 - progress;
            });

            observer.unobserve(skills);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(skills);
  }

  const learning = document.querySelector("#currently-learning");

  if (learning) {
    const observerLearning = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            learning.querySelectorAll(".progress-ring").forEach((ring) => {
              const progress = ring.dataset.progress;
              ring.style.strokeDashoffset = 100 - progress;
            });

            observerLearning.unobserve(learning);
          }
        });
      },
      { threshold: 0.2 },
    );

    observerLearning.observe(learning);
  }
}

setSkillsEvents();
// -------------------------------------------

const skills2 = document.querySelector("#skills");

const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skills2.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observer2.unobserve(skills2);
      }
    });
  },
  { threshold: 0.2 },
);

if (skills2) {
  observer2.observe(skills2);
}

const learning2 = document.querySelector("#skills2");

const observerLearning2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        learning2.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observerLearning2.unobserve(learning2);
      }
    });
  },
  { threshold: 0.2 },
);

if (learning2) {
  observerLearning2.observe(learning2);
}
// -----------------------------------------

// start language pages
const languagePages = {
  "index.html": "english_index.html",
  "english_index.html": "index.html",

  "about_me.html": "english_about_me.html",
  "english_about_me.html": "about_me.html",

  "certificate.html": "english_certificate.html",
  "english_certificate.html": "certificate.html",

  "call_with_me.html": "english_call_with_me.html",
  "english_call_with_me.html": "call_with_me.html",
};
// end language pages

// start change language
async function changeLanguage(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Page not found: " + url);
    }

    const html = await response.text();

    const newDocument = new DOMParser().parseFromString(html, "text/html");

    document.body.innerHTML = newDocument.body.innerHTML;

    document.documentElement.lang = newDocument.documentElement.lang;
    document.documentElement.dir = newDocument.documentElement.dir;

    history.pushState({}, "", url);

    setLanguageEvents();
    setSkillsEvents();
    setAboutEvents();
  } catch (error) {
    console.error("Language change failed:", error);
  }
}
// end change language

// start language events
function setLanguageEvents() {
  let currentPage = window.location.pathname.split("/").pop();

  if (currentPage === "") {
    currentPage = "index.html";
  }

  const targetPage = languagePages[currentPage];

  const language = document.querySelector("#language");
  const language2 = document.querySelector("#language2");

  if (language && targetPage) {
    language.onclick = () => changeLanguage(targetPage);
  }

  if (language2 && targetPage) {
    language2.onclick = () => changeLanguage(targetPage);
  }
}
// end language events

// start initial events
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setLanguageEvents);
} else {
  setLanguageEvents();
}
// end initial events
// start about cards
function setAboutEvents() {
  const buttons = document.querySelectorAll(".toggleBtn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      // start select elements
      const targetId = button.dataset.target;
      const content = document.getElementById(targetId);
      const card = button.closest(".card");
      const arrow = button.querySelector(".arrowIcon");

      if (!content || !card || !arrow) return;
      // end select elements

      // start toggle content
      content.classList.toggle("hidden");

      const isOpen = !content.classList.contains("hidden");
      // end toggle content

      // start change card color
      card.style.background = isOpen
        ? "linear-gradient(145deg, #4b3664, #302340)"
        : "#302340";
      // end change card color

      // start change button color
      button.classList.toggle("bg-white", isOpen);
      button.classList.toggle("text-[#4b3664]", isOpen);
      button.classList.toggle("bg-pale-purple", !isOpen);
      button.classList.toggle("text-white-text", !isOpen);
      // end change button color

      // start rotate arrow
      arrow.classList.toggle("rotate-180", isOpen);
      // end rotate arrow

      // start update button state
      button.setAttribute("aria-expanded", isOpen);
      // end update button state
    });
  });
}
// end about cards

setAboutEvents();
setCertificateEvents();
// ------------------------------------------------------------

// start certificates images
// start certificates images
function setCertificateEvents() {
  if (document.documentElement.dataset.certificateEvents === "true") return;

  document.documentElement.dataset.certificateEvents = "true";

  document.addEventListener("click", (event) => {
    const imageOverlay = document.querySelector("#imageOverlay");
    const zoomedImage = document.querySelector("#zoomedImage");

    if (!imageOverlay || !zoomedImage) return;

    const card = event.target.closest(".certificate-card");

    if (card) {
      const image = card.querySelector(".certificateImage");
      const imageSrc = image?.getAttribute("src");

      if (!imageSrc) return;

      zoomedImage.src = imageSrc;

      imageOverlay.classList.remove("hidden");
      imageOverlay.classList.add("flex");

      document.body.style.overflow = "hidden";

      return;
    }

    if (event.target.closest("#imageOverlay")) {
      imageOverlay.classList.remove("flex");
      imageOverlay.classList.add("hidden");

      zoomedImage.removeAttribute("src");

      document.body.style.overflow = "";
    }
  });
}
// end certificates images

setCertificateEvents();
// end certificates images
setLanguageEvents();
setSkillsEvents();
setAboutEvents();
setCertificateEvents();
