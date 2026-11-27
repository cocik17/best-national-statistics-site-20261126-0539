// Angka Indonesia — routing and wiring. Hash routes, no framework:
// #/ → overview, #/compare → ASEAN, #/trends → the series, #/sources → method.

import { renderOverview, renderCompare, renderTrends, renderSources } from "./views.js";

const PAGES = {
  "/": { render: renderOverview, nav: "Overview" },
  "/compare": { render: renderCompare, nav: "ASEAN compare" },
  "/trends": { render: renderTrends, nav: "Trends" },
  "/sources": { render: renderSources, nav: "Sources" },
};

const app = document.getElementById("app");
const nav = document.getElementById("nav");

function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  const page = PAGES[path] ?? PAGES["/"];
  app.innerHTML = page.render();
  for (const link of nav.querySelectorAll("a")) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + path);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
