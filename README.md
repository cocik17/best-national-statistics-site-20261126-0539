# Angka Indonesia — Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/cocik17/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/cocik17/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: the country's key numbers — population, GDP, jobs, poverty, health — each with its source and year printed on the figure itself, plus an ASEAN comparison on one source and one year, and three short trend series.

## What it does

- **Overview** — eight indicator cards (population, GDP, GDP per capita, growth, inflation, unemployment, poverty, life expectancy), each with a one-line "what this means" and its year + source; plus literacy, fertility and urban share.
- **ASEAN compare** — Indonesia against Singapore, Malaysia, Thailand, Vietnam and the Philippines on GDP per capita, population, life expectancy and unemployment — all 2024, all World Bank, so the comparison is fair.
- **Trends** — GDP per capita 2019–2024 (with the 2020 COVID dip), inflation 2021–2024, poverty 2024–2025.
- **Sources** — every figure with its year and publisher, plus the fine print: where BPS and the World Bank disagree, both are shown and the difference is explained, never hidden.

## The figures (November 2026)

- Population 284.4 million (2025, BPS) · GDP US$1.40 trillion (2024, World Bank) · GDP per capita US$4,925 (2024, World Bank) · GDP growth 5.03% (2024, BPS) · Inflation 1.57% (2024, BPS) · Unemployment 4.85% (Aug 2025, BPS) · Poverty 8.47% (Mar 2025, BPS) · Life expectancy 71.3 years (2024, World Bank) · Adult literacy 96.0% (2020, World Bank).

## Running it

Serve `app/` with any static server and open `index.html` — no build step, no network requests, no framework. `main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.

Entry for the [best-national-statistics-site-20261126-0539 bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539) on make.fun. Referral: `ydyxtegc` — https://make.fun/r/ydyxtegc
