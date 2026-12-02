(() => {
  const targets = document.querySelectorAll(
    ".reveal-3d, .message-card, .message-card .form-kind-button, .message-card .message-field, .message-card .message-submit, .legal-header, .legal-main > .eyebrow, .legal-main > h1, .legal-main > p, .legal-toc, .legal-section, .legal-footer, .video-page main > *"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-in-view", entry.isIntersecting);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
  );

  targets.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--scroll-delay", `${Math.min(index % 5, 4) * 55}ms`);
    observer.observe(element);
  });
})();
