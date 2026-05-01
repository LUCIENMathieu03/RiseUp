import { useEffect } from "react";

export function useReveal(threshold = 0.12) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal-block");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
