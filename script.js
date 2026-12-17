/* =====================================
   EVIDENCE POPUP
===================================== */

const evidence = {
  google: {
    title: "Google AI Essentials Certificate ♡",
    message: "Your Google AI Essentials certificate will be added here."
  },
  dean: {
    title: "Dean's List Evidence ♡",
    message: "Your Semester 3 and Semester 4 certificates will be added here."
  },
  codex: {
    title: "CODEX UniSZA Evidence ♡",
    message: "Your programme photos will be added here."
  },
  business: {
    title: "Online Business Evidence ♡",
    message: "Your business photos and Instagram screenshots will be added here."
  },
  school: {
    title: "School Programme Evidence ♡",
    message: "Your programme photos will be added here."
  },
  projects: {
    title: "Academic Project Evidence ♡",
    message: "Your project screenshots will be added here."
  }
};

function openEvidence(type) {
  const item = evidence[type];
  if (!item) return;

  document.getElementById("evidenceTitle").textContent = item.title;
  document.getElementById("evidenceContent").textContent = item.message;
  document.getElementById("evidenceModal").style.display = "flex";
}

function closeEvidence() {
  document.getElementById("evidenceModal").style.display = "none";
}

// Close when clicking the dark background
window.addEventListener("click", function (event) {
  if (event.target === document.getElementById("evidenceModal")) {
    closeEvidence();
  }
});

// Close with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeEvidence();
  }
});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  const elements = document.querySelectorAll(
    ".card, .hero-content, .hero-image, .section-label, section h2"
  );

  // Old browsers without IntersectionObserver: just show everything
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("show");
        observer.unobserve(el);

        // Remove the stagger delay after the reveal,
        // so hover effects respond instantly
        setTimeout(function () {
          el.style.transitionDelay = "";
        }, 1200);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(function (element, index) {
    element.classList.add("reveal");
    element.style.transitionDelay = (index % 3) * 0.15 + "s";
    observer.observe(element);
  });

});
