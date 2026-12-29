"use client";

import { useEffect, useRef } from "react";

let observer;

function observeReveal(node) {
  if (!("IntersectionObserver" in window)) {
    node.classList.add("is-visible");
    return undefined;
  }

  observer ||= new IntersectionObserver((entries, current) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        current.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  observer.observe(node);
  return () => observer.unobserve(node);
}

export default function Reveal({ children, delay = 0, className = "", variant = "up" }) {
  const ref = useRef(null);

  useEffect(() => observeReveal(ref.current), []);

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
