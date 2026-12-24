// Smooth same-page navigation, with interruption and reduced-motion support.
(() => {
  const root = document.documentElement;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let previousBehavior = "";
  function stop() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    root.style.scrollBehavior = previousBehavior;
  }
  function focusTarget(target) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({preventScroll:true});
  }
  function go(target, hash) {
    stop();
    const start = window.scrollY;
    const max = Math.max(0, root.scrollHeight - window.innerHeight);
    const end = Math.min(max, Math.max(0, target.getBoundingClientRect().top + start - 16));
    const distance = end - start;
    previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    if (hash !== location.hash) history.pushState(null, "", hash);
    if (preference.matches || Math.abs(distance) < 2) {
      window.scrollTo(0, end);
      root.style.scrollBehavior = previousBehavior;
      focusTarget(target);
      return;
    }
    const duration = Math.min(1150, Math.max(460, Math.abs(distance) * .42));
    const began = performance.now();
    function step(now) {
      const t = Math.min(1, (now - began) / duration);
      const eased = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
      window.scrollTo(0, start + distance * eased);
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        frame = 0;
        root.style.scrollBehavior = previousBehavior;
        focusTarget(target);
      }
    }
    frame = requestAnimationFrame(step);
  }
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    const hash = link.getAttribute("href");
    const target = hash && hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    go(target, hash);
  });
  window.addEventListener("wheel", stop, {passive:true});
  window.addEventListener("touchstart", stop, {passive:true});
  window.addEventListener("popstate", stop);
  window.addEventListener("keydown", event => {
    if (["Escape","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)) stop();
  });
})();
