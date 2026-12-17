import { useLayoutEffect } from "react";

const revealTargetSelector = ".home-reveal, .scroll-reveal";

function showTargets(targets) {
  targets.forEach((target) => {
    target.classList.remove("scroll-reveal-animated");
    target.classList.add("is-visible");
  });
}

function animateTarget(target) {
  target.classList.add("is-visible", "scroll-reveal-animated");
  target.addEventListener(
    "animationend",
    () => target.classList.remove("scroll-reveal-animated"),
    { once: true },
  );
}

export default function useScrollReveal(rootRef, refreshKey = null) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return undefined;

    const targets = Array.from(root.querySelectorAll(revealTargetSelector));
    const unrevealedTargets = targets.filter(
      (target) => !target.classList.contains("is-visible"),
    );
    if (unrevealedTargets.length === 0) return undefined;

    let observer;
    let isActive = true;
    let isRevealDisabled = false;
    let pendingTargets = unrevealedTargets.length;
    let motionPreference;

    const disconnectObserver = () => {
      try {
        observer?.disconnect();
      } catch {
        // Visibility must not depend on observer cleanup succeeding.
      }
    };

    const showEverything = () => {
      isRevealDisabled = true;
      disconnectObserver();
      root.classList.remove("scroll-reveal-ready");
      showTargets(targets);
    };

    const handleMotionPreference = (event) => {
      if (event.matches) showEverything();
    };

    try {
      motionPreference =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;

      if (
        motionPreference?.matches ||
        typeof window.IntersectionObserver !== "function"
      ) {
        showEverything();
        return undefined;
      }

      observer = new window.IntersectionObserver(
        (entries) => {
          if (!isActive || isRevealDisabled) return;

          try {
            entries.forEach((entry) => {
              if (
                !entry.isIntersecting ||
                entry.target.classList.contains("is-visible")
              ) {
                return;
              }
              animateTarget(entry.target);
              observer.unobserve(entry.target);
              pendingTargets -= 1;
            });

            if (pendingTargets === 0) observer.disconnect();
          } catch {
            showEverything();
          }
        },
        { threshold: 0.12 },
      );

      unrevealedTargets.forEach((target) => observer.observe(target));
      motionPreference?.addEventListener("change", handleMotionPreference);
      root.classList.add("scroll-reveal-ready");
    } catch {
      isActive = false;
      isRevealDisabled = true;
      disconnectObserver();
      root.classList.remove("scroll-reveal-ready");
      showTargets(targets);
      return undefined;
    }

    return () => {
      isActive = false;
      disconnectObserver();
      motionPreference?.removeEventListener("change", handleMotionPreference);
      root.classList.remove("scroll-reveal-ready");
      root
        .querySelectorAll(".scroll-reveal-animated")
        .forEach((target) => target.classList.remove("scroll-reveal-animated"));
    };
  }, [rootRef, refreshKey]);
}
