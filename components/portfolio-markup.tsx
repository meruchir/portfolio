"use client";

import { useEffect } from "react";

export function PortfolioMarkup({ html }: { html: string }) {
  useEffect(() => {
    const toggle = document.querySelector<HTMLButtonElement>(".topbar__toggle");
    const nav = document.getElementById("primary-navigation");
    if (!toggle || !nav) return;

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    const onToggle = () => {
      const open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    const onOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
      if (event.target instanceof Node) {
        document.querySelectorAll<HTMLElement>(".timeline-bar.is-open").forEach((bar) => {
          if (!bar.contains(event.target as Node)) {
            bar.classList.remove("is-open");
            bar.setAttribute("aria-expanded", "false");
          }
        });
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNav();
    };

    toggle.addEventListener("click", onToggle);
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
    document.addEventListener("click", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    const yearsExperience = document.getElementById("years-experience");
    if (yearsExperience) yearsExperience.textContent = `${new Date().getFullYear() - 2013}+`;

    const timelineHandlers: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".timeline-bar").forEach((bar) => {
      const role = bar.querySelector(".label-role")?.textContent?.trim();
      const company = bar.querySelector(".label-company")?.textContent?.trim();
      bar.tabIndex = 0;
      bar.setAttribute("role", "button");
      bar.setAttribute("aria-expanded", "false");
      if (role && company) bar.setAttribute("aria-label", `${role}, ${company}. Focus to view details.`);
      const toggleDetails = () => {
        const open = bar.classList.toggle("is-open");
        bar.setAttribute("aria-expanded", String(open));
      };
      const onTimelineKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleDetails();
        }
      };
      bar.addEventListener("click", toggleDetails);
      bar.addEventListener("keydown", onTimelineKeyDown);
      timelineHandlers.push(() => {
        bar.removeEventListener("click", toggleDetails);
        bar.removeEventListener("keydown", onTimelineKeyDown);
      });
    });

    return () => {
      toggle.removeEventListener("click", onToggle);
      nav.querySelectorAll("a").forEach((link) => link.removeEventListener("click", closeNav));
      document.removeEventListener("click", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
      timelineHandlers.forEach((remove) => remove());
    };
  }, []);

  return <div className="portfolio-root" dangerouslySetInnerHTML={{ __html: html }} />;
}
