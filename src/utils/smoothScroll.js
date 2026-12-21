let activeScrollAnimation = null;

/**
 * Scroll lent et fluide vers une position verticale exacte (en pixels),
 * avec annulation automatique si l'utilisateur interagit pendant le défilement.
 */
export function smoothScrollToY(targetY, customDuration) {
  if (activeScrollAnimation) {
    cancelAnimationFrame(activeScrollAnimation);
    activeScrollAnimation = null;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  // Durée proportionnelle à la distance (entre 850 ms et 1450 ms) pour un scroll lent et fluide
  const duration = customDuration ?? Math.min(1450, Math.max(850, Math.abs(distance) * 0.55));
  let startTime = null;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const cleanupListeners = () => {
    window.removeEventListener('wheel', cancelOnUserInput);
    window.removeEventListener('touchstart', cancelOnUserInput);
    window.removeEventListener('keydown', cancelOnUserInput);
  };

  const cancelOnUserInput = () => {
    if (activeScrollAnimation) {
      cancelAnimationFrame(activeScrollAnimation);
      activeScrollAnimation = null;
    }
    cleanupListeners();
  };

  window.addEventListener('wheel', cancelOnUserInput, { passive: true });
  window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
  window.addEventListener('keydown', cancelOnUserInput, { passive: true });

  function step(currentTime) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      activeScrollAnimation = requestAnimationFrame(step);
    } else {
      activeScrollAnimation = null;
      cleanupListeners();
    }
  }

  activeScrollAnimation = requestAnimationFrame(step);
}

/**
 * Scroll lent et fluide vers une section donnée (ou le haut de la page),
 * avec annulation automatique si l'utilisateur interagit pendant le défilement.
 */
export function smoothScrollToElement(elementId, customDuration) {
  let targetY = 0;
  if (elementId && elementId !== 'home') {
    const el = document.getElementById(elementId);
    if (!el) return;
    targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24);
  }
  smoothScrollToY(targetY, customDuration);
}
