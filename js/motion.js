// ============================================================
// Motion: divisores animados + reveal ao rolar
// ============================================================

(function () {
  const root = document.documentElement;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  root.classList.add("motion-ready");

  const sections = Array.from(document.querySelectorAll("section"));
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  // ----------------------------------------------------------
  // Reduzir movimento: tudo visível e estático
  // ----------------------------------------------------------
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    sections.forEach((section) => section.classList.add("divider-visible"));
    return;
  }

  // ----------------------------------------------------------
  // 1. Divisores que se desenham ao entrar na viewport
  // ----------------------------------------------------------
  if ("IntersectionObserver" in window) {
    const dividerObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("divider-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((section) => dividerObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("divider-visible"));
  }

  // ----------------------------------------------------------
  // 2. Reveal dos elementos ao entrar na viewport
  // ----------------------------------------------------------
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const siblings = Array.from(
            el.parentElement?.querySelectorAll(":scope > .reveal") || []
          );
          const index = Math.max(0, siblings.indexOf(el));

          el.style.transitionDelay = `${Math.min(index, 4) * 120}ms`;
          el.classList.add("is-visible");
          observer.unobserve(el);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
