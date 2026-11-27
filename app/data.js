// Angka Indonesia — the figures.
// Every number below is a published figure, with its year and its source
// written beside it. Nothing here is estimated by this site: where two
// publishers disagree (BPS vs World Bank population, BPS vs ILO-modelled
// unemployment) both are shown and the difference is explained on the
// Sources page, not hidden.

export const INDICATORS = [
  {
    id: "population",
    label: "Population",
    value: "284.4 million",
    detail: "4th most populous country in the world",
    year: "2025",
    source: "BPS — Statistics Indonesia, mid-year projection",
    meaning: "About 1 in every 28 people on Earth lives in Indonesia.",
  },
  {
    id: "gdp",
    label: "GDP",
    value: "US$1.40 trillion",
    detail: "16th largest economy in the world",
    year: "2024",
    source: "World Bank, World Development Indicators",
    meaning: "The value of everything the country produced in a year.",
  },
  {
    id: "gdp-per-capita",
    label: "GDP per capita",
    value: "US$4,925",
    detail: "Upper-middle-income economy",
    year: "2024",
    source: "World Bank, World Development Indicators",
    meaning: "Average output per person — the usual yardstick for living standards.",
  },
  {
    id: "gdp-growth",
    label: "GDP growth",
    value: "5.03%",
    detail: "Real growth, year on year",
    year: "2024",
    source: "BPS — Statistics Indonesia",
    meaning: "The economy grew about 5% in real terms — in line with the last three years.",
  },
  {
    id: "inflation",
    label: "Inflation (CPI)",
    value: "1.57%",
    detail: "Consumer prices, annual average",
    year: "2024",
    source: "BPS — Statistics Indonesia",
    meaning: "Prices rose 1.57% over the year — the lowest annual rate in years.",
  },
  {
    id: "unemployment",
    label: "Unemployment",
    value: "4.85%",
    detail: "Open unemployment rate (TPT), 7.46 million people",
    year: "Aug 2025",
    source: "BPS — Statistics Indonesia (Sakernas)",
    meaning: "Share of the labour force with no paid work at all in the survey week.",
  },
  {
    id: "poverty",
    label: "Poverty rate",
    value: "8.47%",
    detail: "23.85 million people below the poverty line",
    year: "Mar 2025",
    source: "BPS — Statistics Indonesia",
    meaning: "Poverty line: Rp609,160 per person per month.",
  },
  {
    id: "life-expectancy",
    label: "Life expectancy",
    value: "71.3 years",
    detail: "At birth, both sexes",
    year: "2024",
    source: "World Bank, World Development Indicators",
    meaning: "A newborn in Indonesia can expect to live 71.3 years.",
  },
];

export const PEOPLE_STATS = [
  {
    label: "Adult literacy",
    value: "96.0%",
    year: "2020",
    source: "World Bank (ages 15+)",
    note: "Latest year the World Bank publishes for Indonesia.",
  },
  {
    label: "Fertility rate",
    value: "2.13",
    year: "2025",
    source: "BPS (SUPAS 2025)",
    note: "Children per woman — just above the 2.1 replacement level.",
  },
  {
    label: "Urban population",
    value: "59.2%",
    year: "2024",
    source: "World Bank",
    note: "Share of people living in urban areas.",
  },
];

// GDP per capita, current US$, World Bank WDI (NY.GDP.PCAP.CD).
export const GDP_PER_CAPITA_TREND = [
  { year: 2019, value: 4107 },
  { year: 2020, value: 3854 },
  { year: 2021, value: 4287 },
  { year: 2022, value: 4731 },
  { year: 2023, value: 4876 },
  { year: 2024, value: 4925 },
];

// Annual inflation (CPI), BPS.
export const INFLATION_TREND = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Poverty rate, BPS (March and September rounds).
export const POVERTY_TREND = [
  { year: "Mar 2024", value: 9.03 },
  { year: "Sep 2024", value: 8.57 },
  { year: "Mar 2025", value: 8.47 },
  { year: "Sep 2025", value: 8.25 },
];

// ASEAN comparison — all 2024, all World Bank WDI, one source, one year,
// one definition per column, so the countries are truly comparable.
// GDP per capita: NY.GDP.PCAP.CD (current US$). Population: SP.POP.TOTL.
// Life expectancy: SP.DYN.LE00.IN (years). Unemployment: SL.UEM.TOTL.ZS
// (ILO-modelled estimate, % of labour force).
export const ASEAN = [
  { country: "Singapore", gdpPerCapita: 94897, population: 6.0, lifeExpectancy: 83.3, unemployment: 2.74 },
  { country: "Malaysia", gdpPerCapita: 11874, population: 35.6, lifeExpectancy: 76.8, unemployment: 3.85 },
  { country: "Thailand", gdpPerCapita: 7387, population: 71.7, lifeExpectancy: 76.6, unemployment: 0.78 },
  { country: "Indonesia", gdpPerCapita: 4925, population: 283.5, lifeExpectancy: 71.3, unemployment: 3.30 },
  { country: "Vietnam", gdpPerCapita: 4717, population: 101.0, lifeExpectancy: 74.7, unemployment: 1.60 },
  { country: "Philippines", gdpPerCapita: 3985, population: 115.8, lifeExpectancy: 69.9, unemployment: 2.20 },
];

export const SOURCES = [
  { indicator: "Population", value: "284.4 million", year: "2025", source: "BPS — Statistics Indonesia, mid-year projection" },
  { indicator: "GDP", value: "US$1.40 trillion", year: "2024", source: "World Bank, World Development Indicators (NY.GDP.MKTP.CD)" },
  { indicator: "GDP per capita", value: "US$4,925", year: "2024", source: "World Bank, World Development Indicators (NY.GDP.PCAP.CD)" },
  { indicator: "GDP growth", value: "5.03%", year: "2024", source: "BPS — Statistics Indonesia" },
  { indicator: "Inflation (CPI)", value: "1.57%", year: "2024", source: "BPS — Statistics Indonesia" },
  { indicator: "Unemployment (open, TPT)", value: "4.85%", year: "Aug 2025", source: "BPS — Statistics Indonesia (Sakernas)" },
  { indicator: "Poverty rate", value: "8.47%", year: "Mar 2025", source: "BPS — Statistics Indonesia" },
  { indicator: "Life expectancy", value: "71.3 years", year: "2024", source: "World Bank, World Development Indicators (SP.DYN.LE00.IN)" },
  { indicator: "Adult literacy", value: "96.0%", year: "2020", source: "World Bank, World Development Indicators (SE.ADT.LITR.ZS)" },
  { indicator: "Fertility rate", value: "2.13", year: "2025", source: "BPS — Statistics Indonesia (SUPAS 2025)" },
  { indicator: "Urban population", value: "59.2%", year: "2024", source: "World Bank, World Development Indicators" },
  { indicator: "ASEAN comparison (all columns)", value: "6 countries", year: "2024", source: "World Bank, World Development Indicators — one source, one year" },
];
