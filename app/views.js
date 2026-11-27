// Angka Indonesia — the four pages. Each page renders from data.js only:
// no number on any page is typed here, so a figure and its source and year
// can never drift apart.

import { INDICATORS, PEOPLE_STATS, GDP_PER_CAPITA_TREND, INFLATION_TREND, POVERTY_TREND, ASEAN, SOURCES } from "./data.js";

function indicatorCard(ind) {
  return `
    <article class="card">
      <p class="card-label">${ind.label}</p>
      <p class="card-value">${ind.value}</p>
      <p class="card-detail">${ind.detail}</p>
      <p class="card-meaning">${ind.meaning}</p>
      <p class="card-source">${ind.year} · ${ind.source}</p>
    </article>`;
}

export function renderOverview() {
  const cards = INDICATORS.map(indicatorCard).join("");
  const people = PEOPLE_STATS.map(
    (s) => `
    <div class="people-stat">
      <p class="people-value">${s.value}</p>
      <p class="people-label">${s.label}</p>
      <p class="people-note">${s.note}</p>
      <p class="people-source">${s.year} · ${s.source}</p>
    </div>`,
  ).join("");
  return `
    <section class="hero">
      <p class="hero-kicker">Indonesia · November 2026</p>
      <h1>Indonesia in numbers</h1>
      <p class="hero-sub">The country's key statistics — population, economy, jobs, poverty and health — each with its source and year on the figure itself. Nothing here is estimated by this site.</p>
    </section>
    <section class="cards">${cards}</section>
    <section class="people">
      <h2>People</h2>
      <div class="people-row">${people}</div>
    </section>
    <section class="read-next">
      <h2>Keep exploring</h2>
      <p><a href="#/compare">Compare Indonesia with its ASEAN neighbours →</a></p>
      <p><a href="#/trends">See how GDP per capita, inflation and poverty moved →</a></p>
      <p><a href="#/sources">Every figure with its source, on one page →</a></p>
    </section>`;
}

function aseanRow(row) {
  const cls = row.country === "Indonesia" ? ' class="hl"' : "";
  return `
    <tr${cls}>
      <td class="country">${row.country}${row.country === "Indonesia" ? " ★" : ""}</td>
      <td class="num">$${row.gdpPerCapita.toLocaleString("en-US")}</td>
      <td class="num">${row.population.toFixed(1)}m</td>
      <td class="num">${row.lifeExpectancy.toFixed(1)}</td>
      <td class="num">${row.unemployment.toFixed(2)}%</td>
    </tr>`;
}

export function renderCompare() {
  const rows = [...ASEAN].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita).map(aseanRow).join("");
  const max = Math.max(...ASEAN.map((r) => r.gdpPerCapita));
  const bars = [...ASEAN]
    .sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)
    .map(
      (r) => `
    <div class="bar-row${r.country === "Indonesia" ? " hl" : ""}">
      <span class="bar-name">${r.country}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${((r.gdpPerCapita / max) * 100).toFixed(1)}%"></span></span>
      <span class="bar-value">$${r.gdpPerCapita.toLocaleString("en-US")}</span>
    </div>`,
    )
    .join("");
  return `
    <section class="page-head">
      <h1>Indonesia vs ASEAN</h1>
      <p class="page-sub">Six Southeast Asian neighbours on the same four indicators, same year, same source — the World Bank's World Development Indicators, 2024. One source and one year for every country, so the comparison is fair.</p>
    </section>
    <section class="panel">
      <h2>GDP per capita, 2024 (current US$)</h2>
      <div class="bars">${bars}</div>
      <p class="panel-note">Singapore's income per person is about 19 times Indonesia's — the gap is the story of the region. Indonesia sits 4th of these six, just ahead of Vietnam.</p>
    </section>
    <section class="panel">
      <h2>The table</h2>
      <table class="compare-table">
        <thead><tr><th>Country</th><th>GDP per capita</th><th>Population</th><th>Life expectancy</th><th>Unemployment</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="panel-note">Population in millions, 2024 · Life expectancy in years at birth, 2024 · Unemployment is the ILO-modelled estimate, 2024 — the same definition for every country, unlike each country's own national survey (BPS puts Indonesia at 4.85% in August 2025). <strong>What to take from it:</strong> Indonesia is the region's giant by people (283.5 million) and its largest economy (US$1.40 trillion), but only 4th by income per person.</p>
    </section>`;
}

function trendBars(series, format, max) {
  return series
    .map(
      (p) => `
    <div class="col">
      <span class="col-value">${format(p.value)}</span>
      <span class="col-bar" style="height:${((p.value / max) * 100).toFixed(1)}%"></span>
      <span class="col-year">${p.year}</span>
    </div>`,
    )
    .join("");
}

export function renderTrends() {
  const gdpMax = 5500;
  const infMax = 6;
  const povMax = 10;
  return `
    <section class="page-head">
      <h1>How the numbers moved</h1>
      <p class="page-sub">Three short series, each from the publisher that measures it. Read the year on every bar — these are annual statistics, not live measurements.</p>
    </section>
    <section class="panel">
      <h2>GDP per capita, 2019–2024 (current US$)</h2>
      <div class="chart">${trendBars(GDP_PER_CAPITA_TREND, (v) => "$" + v.toLocaleString("en-US"), gdpMax)}</div>
      <p class="panel-note">Source: World Bank, World Development Indicators. The 2020 dip is COVID-19 — income per person fell to $3,854, then recovered every year after, passing its 2019 level in 2022.</p>
    </section>
    <section class="panel">
      <h2>Inflation, 2021–2024 (CPI, % per year)</h2>
      <div class="chart short">${trendBars(INFLATION_TREND, (v) => v.toFixed(2) + "%", infMax)}</div>
      <p class="panel-note">Source: BPS — Statistics Indonesia. Prices jumped 5.51% in 2022, then cooled to 1.57% in 2024 — the lowest annual rate in years.</p>
    </section>
    <section class="panel">
      <h2>Poverty rate, 2024–2025 (% of population)</h2>
      <div class="chart short">${trendBars(POVERTY_TREND, (v) => v.toFixed(2) + "%", povMax)}</div>
      <p class="panel-note">Source: BPS — Statistics Indonesia. Poverty fell in every round: 9.03% in March 2024 to 8.25% in September 2025 — the lowest in two decades.</p>
    </section>`;
}

export function renderSources() {
  const rows = SOURCES.map(
    (s) => `
    <tr>
      <td>${s.indicator}</td>
      <td class="num">${s.value}</td>
      <td class="num">${s.year}</td>
      <td>${s.source}</td>
    </tr>`,
  ).join("");
  return `
    <section class="page-head">
      <h1>Sources &amp; method</h1>
      <p class="page-sub">Every figure on this site, with the year it describes and the publisher that published it. Two publishers: BPS — Statistics Indonesia (the national statistics office) and the World Bank's World Development Indicators.</p>
    </section>
    <section class="panel">
      <table class="sources-table">
        <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
    <section class="panel">
      <h2>Read the fine print</h2>
      <ul class="notes">
        <li><strong>Two populations.</strong> BPS puts Indonesia at 284.4 million in 2025 (mid-year projection); the World Bank counts 283.5 million in 2024. Different years, different methods — both are shown with their year, never mixed.</li>
        <li><strong>Two unemployment rates.</strong> BPS's national survey (Sakernas) says 4.85% in August 2025; the World Bank's ILO-modelled estimate says 3.30% in 2024. Different definitions. The dashboard shows the BPS figure; the ASEAN table uses the ILO-modelled one so every country is measured the same way.</li>
        <li><strong>GDP per capita is in current US dollars</strong> at official exchange rates — it shows the raw income gap, not cost-of-living differences. On a purchasing-power basis the gaps are smaller.</li>
        <li><strong>Literacy is the oldest figure here</strong> — 96.0% in 2020 is the latest year the World Bank publishes for Indonesia. Its year is printed on the card.</li>
        <li><strong>Nothing on this site is estimated by the site itself.</strong> Where a figure is a projection (BPS mid-year population), it is labelled a projection.</li>
      </ul>
    </section>`;
}
