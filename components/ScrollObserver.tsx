"use client";
import { useEffect } from "react";

export default function ScrollObserver() {
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Once revealed, keep it visible (or unobserve)
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "0px 0px -40px 0px", // triggers when 40px into the screen
      threshold: 0.1,
    });

    // Helper to observe all current elements
    const observeElements = () => {
      const elements = document.querySelectorAll(".reveal:not(.active)");
      elements.forEach((el) => observer.observe(el));
    };

    observeElements();

    // Re-observe if dynamic elements load (like products from API)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}
