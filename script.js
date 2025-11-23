// -----------------------------
// DATA (placeholder – swap with real values later)
// -----------------------------
const BRAND_DATA = [
  {
    brand: "Chanel",
    logo: "assets/chanel.png",
    byYear: {
      2015: { minimalism: 7.2, revenue: 9.5 },
      2020: { minimalism: 7.8, revenue: 11.1 },
      2025: { minimalism: 8.1, revenue: 12.3 },
    },
  },
  {
    brand: "Hermès",
    logo: "assets/hermes.png",
    byYear: {
      2015: { minimalism: 8.4, revenue: 4.8 },
      2020: { minimalism: 8.7, revenue: 6.4 },
      2025: { minimalism: 9.0, revenue: 7.2 },
    },
  },
  {
    brand: "Louis Vuitton",
    logo: "assets/louis-vuitton.png",
    byYear: {
      2015: { minimalism: 7.0, revenue: 10.0 },
      2020: { minimalism: 7.4, revenue: 13.0 },
      2025: { minimalism: 7.9, revenue: 15.2 },
    },
  },
  {
    brand: "Dior",
    logo: "assets/dior.png",
    byYear: {
      2015: { minimalism: 6.6, revenue: 6.1 },
      2020: { minimalism: 7.1, revenue: 7.5 },
      2025: { minimalism: 7.4, revenue: 8.4 },
    },
  },
  {
    brand: "Gucci",
    logo: "assets/gucci.png",
    byYear: {
      2015: { minimalism: 5.9, revenue: 4.3 },
      2020: { minimalism: 6.3, revenue: 6.2 },
      2025: { minimalism: 6.7, revenue: 7.0 },
    },
  },
  {
    brand: "Prada",
    logo: "assets/prada.png",
    byYear: {
      2015: { minimalism: 6.4, revenue: 3.5 },
      2020: { minimalism: 6.9, revenue: 4.1 },
      2025: { minimalism: 7.2, revenue: 4.8 },
    },
  },
  {
    brand: "Balenciaga",
    logo: "assets/balenciaga.png",
    byYear: {
      2015: { minimalism: 6.2, revenue: 1.6 },
      2020: { minimalism: 6.8, revenue: 2.3 },
      2025: { minimalism: 7.1, revenue: 2.7 },
    },
  },
  {
    brand: "Saint Laurent",
    logo: "assets/saint-laurent.png",
    byYear: {
      2015: { minimalism: 7.6, revenue: 1.8 },
      2020: { minimalism: 7.9, revenue: 2.3 },
      2025: { minimalism: 8.1, revenue: 2.9 },
    },
  },
  {
    brand: "Bottega Veneta",
    logo: "assets/bottega-veneta.png",
    byYear: {
      2015: { minimalism: 6.8, revenue: 1.2 },
      2020: { minimalism: 7.3, revenue: 1.6 },
      2025: { minimalism: 7.7, revenue: 2.0 },
    },
  },
];

function getAllYears() {
  const yearSet = new Set();
  BRAND_DATA.forEach((b) => {
    Object.keys(b.byYear).forEach((y) => yearSet.add(Number(y)));
  });
  return Array.from(yearSet).sort((a, b) => a - b);
}

// -----------------------------
// SCROLL PROGRESS BAR
// -----------------------------
const progressBar = document.querySelector(".scroll-progress__bar");

function updateScrollProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;
  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }
}

window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();

// -----------------------------
// SMOOTH SCROLLING
// -----------------------------
const startBtn = document.getElementById("startScroll");
const firstPage = document.getElementById("page-1");

if (startBtn && firstPage) {
  startBtn.addEventListener("click", () => {
    firstPage.scrollIntoView({ behavior: "smooth" });
  });
}

document.querySelectorAll(".site-nav a[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// -----------------------------
// PAGE FADE-IN / OUT + TEXT POP
// -----------------------------
const pages = document.querySelectorAll(".page");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.35 }
  );

  pages.forEach((p) => observer.observe(p));
} else {
  pages.forEach((p) => p.classList.add("is-visible"));
}

// -----------------------------
// BRAND GALLERY SELECTION + STAGGER
// -----------------------------
let selectedBrandName = null;
const brandCards = document.querySelectorAll(".brand-card");
const selectionMsg = document.getElementById("brandSelectionMsg");

// more dramatic stagger
brandCards.forEach((card, index) => {
  card.style.setProperty("--brand-delay", `${index * 120}ms`);
});

brandCards.forEach((card) => {
  card.addEventListener("click", () => {
    brandCards.forEach((c) => c.classList.remove("brand-card--selected"));
    card.classList.add("brand-card--selected");

    selectedBrandName = card.getAttribute("data-brand");
    if (selectionMsg && selectedBrandName) {
      selectionMsg.textContent = `You chose: ${selectedBrandName} as the most luxurious homepage.`;
    }
    if (chartIntroDone) {
      renderScatter(true, false); // animate update when year/selection changes
    }
  });
});

// -----------------------------
// SCATTER PLOT WITH LOGOS
// -----------------------------
const scatterContainer = document.getElementById("scatterPlot");
const scatterCaption = document.getElementById("scatterCaption");
const scatterYearSelect = document.getElementById("scatterYear");

if (scatterYearSelect) {
  const years = getAllYears();
  years.forEach((year) => {
    const opt = document.createElement("option");
    opt.value = String(year);
    opt.textContent = year;
    scatterYearSelect.appendChild(opt);
  });
  const yearsArr = getAllYears();
  scatterYearSelect.value = String(yearsArr[yearsArr.length - 1]);

  scatterYearSelect.addEventListener("change", () => {
    if (chartIntroDone) {
      renderScatter(true, false);
    } else {
      chartIntroDone = true;
      renderScatter(false, true);
    }
  });
}

function getScatterDataForYear(year) {
  return BRAND_DATA.map((b) => {
    const entry = b.byYear[year];
    if (!entry) return null;
    return {
      brand: b.brand,
      logo: b.logo,
      minimalism: entry.minimalism,
      revenue: entry.revenue,
    };
  }).filter(Boolean);
}

function drawScatterPoints(year, data, introAnimation) {
  scatterContainer.innerHTML = "";

  const minMin = Math.min(...data.map((d) => d.minimalism));
  const maxMin = Math.max(...data.map((d) => d.minimalism));
  const minRev = 0;
  const maxRev = Math.max(...data.map((d) => d.revenue));

  function scaleX(value) {
    const pad = 0.06;
    const t = (value - minMin) / (maxMin - minMin || 1);
    return pad + t * (1 - pad * 2);
  }

  function scaleY(value) {
    const pad = 0.08;
    const t = (value - minRev) / (maxRev - minRev || 1);
    return pad + t * (1 - pad * 2);
  }

  data.forEach((d, i) => {
    const point = document.createElement("div");
    point.className = "scatter-point";

    if (introAnimation) {
      point.classList.add("scatter-point--intro");
      point.style.setProperty("--delay", `${i * 100}ms`);
    }

    if (selectedBrandName && d.brand === selectedBrandName) {
      point.classList.add("scatter-point--selected");
    }

    const img = document.createElement("img");
    img.src = d.logo;
    img.alt = d.brand;
    point.appendChild(img);

    const leftPercent = scaleX(d.minimalism) * 100;
    const bottomPercent = scaleY(d.revenue) * 100;

    point.style.left = `${leftPercent}%`;
    point.style.bottom = `${bottomPercent}%`;
    point.title = `${d.brand} · Minimalism ${d.minimalism.toFixed(
      1
    )}, Revenue ${d.revenue.toFixed(1)}bn`;

    scatterContainer.appendChild(point);
  });

  if (scatterCaption) {
    scatterCaption.textContent = `Year ${year}: logos are positioned by minimalism score (x-axis) and annual revenue in USD billions (y-axis).`;
  }
}

function renderScatter(animate = false, introAnimation = false) {
  if (!scatterContainer || !scatterYearSelect) return;

  const year = Number(scatterYearSelect.value);
  const data = getScatterDataForYear(year);
  if (!data.length) {
    scatterContainer.innerHTML = "";
    if (scatterCaption) {
      scatterCaption.textContent =
        "No data available for this year. Update BRAND_DATA to include values.";
    }
    return;
  }

  if (animate) {
    scatterContainer.classList.add("scatter-plot--transition-out");
    setTimeout(() => {
      drawScatterPoints(year, data, false);
      scatterContainer.classList.remove("scatter-plot--transition-out");
      scatterContainer.classList.add("scatter-plot--transition-in");
      setTimeout(() => {
        scatterContainer.classList.remove("scatter-plot--transition-in");
      }, 260);
    }, 200);
  } else {
    drawScatterPoints(year, data, introAnimation);
  }
}

// animate scatter when chart page scrolls into view
const chartPage = document.getElementById("page-4");
let chartIntroDone = false;

if (chartPage && "IntersectionObserver" in window) {
  const chartObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !chartIntroDone) {
          chartIntroDone = true;
          renderScatter(false, true); // first time: scatter in
        }
      });
    },
    { threshold: 0.4 }
  );
  chartObserver.observe(chartPage);
} else {
  chartIntroDone = true;
  renderScatter(false, true);
}
