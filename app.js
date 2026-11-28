import {
  FX_RATE,
  GATEWAY_SCHOOLS,
  FUNNEL_VIEWS,
  INCOME_BENCHMARKS,
  CLUSTERS,
  DATA_GAPS
} from "./data.js";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function formatINR(value) {
  return `₹${inr.format(Math.round(value))}`;
}

function formatCrore(cr) {
  return `₹${inr.format(Math.round(cr))} cr`;
}

function formatUSDFromCrore(cr) {
  const usdM = (cr * 10) / FX_RATE; // 1 crore = 10M INR
  if (usdM >= 1000) {
    return `$${(usdM / 1000).toFixed(2)}B`;
  }
  return `$${Math.round(usdM)}M`;
}

// 1. Header scroll state
const siteHeader = document.getElementById("siteHeader");
function updateHeaderScroll() {
  if (window.scrollY > 36) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }
}
window.addEventListener("scroll", updateHeaderScroll, { passive: true });
updateHeaderScroll();

// 2. Gateway Funnel Explorer
const funnelTabs = document.getElementById("funnelTabs");
const gatewayTableBody = document.getElementById("gatewayTableBody");

function renderFunnel(key) {
  const data = FUNNEL_VIEWS[key];
  document.getElementById("funnelTitle").textContent = data.label;
  document.getElementById("funnelTakeaway").textContent = data.takeaway;
  document.getElementById("funnelRate").textContent = data.selectPct;
  document.getElementById("funnelApplicantsVal").textContent = data.applicantsText;
  document.getElementById("funnelSeatsVal").textContent = data.seatsText;
  document.getElementById("funnelSpilloverVal").textContent = data.unselectedText;

  const seatPct = Math.max(2, (data.seats / data.applicants) * 100);
  const spillPct = Math.min(98.5, (data.unselected / data.applicants) * 100);

  document.getElementById("barApplicants").style.width = "100%";
  document.getElementById("barSeats").style.width = `${seatPct.toFixed(1)}%`;
  document.getElementById("barSpillover").style.width = `${spillPct.toFixed(1)}%`;

  const rows = key === "all"
    ? GATEWAY_SCHOOLS
    : GATEWAY_SCHOOLS.filter((g) => g.category === key);

  gatewayTableBody.innerHTML = rows
    .map(
      (g) => `
      <tr>
        <td>${g.name}</td>
        <td>${g.campuses}</td>
        <td>${g.applicantsLabel}</td>
        <td>${g.seatsLabel}</td>
        <td>${g.annualFee}</td>
        <td>${g.rule}</td>
      </tr>`
    )
    .join("");
}

funnelTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-funnel]");
  if (!btn) return;
  funnelTabs.querySelectorAll(".seg-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderFunnel(btn.dataset.funnel);
});

renderFunnel("all");

// 3. Household Affordability & Subsidy Arbitrage Calculator
const feeSlider = document.getElementById("feeSlider");
const sprintSlider = document.getElementById("sprintSlider");
const geoTabs = document.getElementById("geoTabs");
let selectedGeo = "rural";

function renderAffordability() {
  const fee = Number(feeSlider.value);
  const sprintYrs = Number(sprintSlider.value);
  const displacedAnnual = selectedGeo === "rural" ? 39600 : 72000;
  const incrementalAnnual = Math.max(0, fee - displacedAnnual);
  const incrementalMonthly = incrementalAnnual / 12;
  const grossMonthly = fee / 12;

  document.getElementById("feeDisplay").textContent = `${formatINR(fee)} / yr`;
  document.getElementById("sprintDisplay").textContent =
    sprintYrs === 1 ? "1 year" : `${sprintYrs} years`;
  document.getElementById("displacedOut").textContent = `${formatINR(displacedAnnual)} / yr`;
  document.getElementById("incrementalYrOut").textContent = `${formatINR(incrementalAnnual)} / yr`;
  document.getElementById("incrementalMoOut").textContent = `${formatINR(incrementalMonthly)} / mo`;
  document.getElementById("monthlyFeeInline").textContent = `${formatINR(grossMonthly)}/mo`;
  document.getElementById("monthlyNetInline").textContent = `${formatINR(incrementalMonthly)}/mo`;

  let bandText = "";
  if (selectedGeo === "rural") {
    if (fee <= 100000) {
      bandText = "Top 15% to 20% Rural (~₹4L to ₹6L+ HH cash)";
    } else if (fee <= 130000) {
      bandText = "Top 10% Rural (~₹6L to ₹10L+ HH cash)";
    } else {
      bandText = "Top 5% to 10% Rural (~₹8L to ₹14L+ HH cash)";
    }
  } else {
    if (fee <= 100000) {
      bandText = "Top 30% to 40% Semi-urban (~₹4L to ₹6L+ HH cash)";
    } else if (fee <= 130000) {
      bandText = "Top 20% Semi-urban (~₹6L to ₹9L+ HH cash)";
    } else {
      bandText = "Top 10% to 15% Semi-urban (~₹8L to ₹15L+ HH cash)";
    }
  }
  document.getElementById("affordBandOut").textContent = bandText;

  // 7 years of free JNV boarding valued at current private boarding alternative
  const jnvValueLakhs = (fee * 7) / 100000;
  const prepSpendLakhs = (fee * sprintYrs) / 100000;
  const roiMultiple = jnvValueLakhs / prepSpendLakhs;
  document.getElementById("arbitrageOut").textContent =
    `₹${jnvValueLakhs.toFixed(2)} lakh saved vs ₹${prepSpendLakhs.toFixed(2)}L spend (${roiMultiple.toFixed(1)}x ROI)`;

  // Render PLFS/HCES benchmark comparison bars with live monthly fee marker
  const maxMonthly = 50000;
  const markerLeft = Math.min(98, (grossMonthly / maxMonthly) * 100);
  const benchHtml = INCOME_BENCHMARKS.map((item) => {
    const widthPct = Math.min(100, (item.monthly / maxMonthly) * 100);
    return `
      <div class="bench-item">
        <div class="bench-top">
          <span>${item.label}</span>
          <strong>${formatINR(item.monthly)}/mo</strong>
        </div>
        <div class="bench-track">
          <div class="bench-fill" style="width: ${widthPct.toFixed(1)}%"></div>
          <div class="bench-marker" style="left: ${markerLeft.toFixed(1)}%" title="Selected monthly boarding fee"></div>
        </div>
        <div class="bench-note">${item.note}</div>
      </div>`;
  }).join("");
  document.getElementById("incomeBenchmarks").innerHTML = benchHtml;
}

feeSlider.addEventListener("input", renderAffordability);
sprintSlider.addEventListener("input", renderAffordability);
geoTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-geo]");
  if (!btn) return;
  selectedGeo = btn.dataset.geo;
  geoTabs.querySelectorAll(".seg-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderAffordability();
});
renderAffordability();

// 4. Interactive Triangulated TAM / SAM / SOM Market Model
const modelTabs = document.getElementById("modelTabs");
const arpuSlider = document.getElementById("arpuSlider");
const defQualSlider = document.getElementById("defQualSlider");
const jnvQualSlider = document.getElementById("jnvQualSlider");
const propensitySlider = document.getElementById("propensitySlider");
const campusSizeSlider = document.getElementById("campusSizeSlider");
let activeModel = "bottomup";

function renderMarketModel() {
  const arpu = Number(arpuSlider.value); // INR
  const arpuLakhs = arpu / 100000;
  const defQualPct = Number(defQualSlider.value) / 100;
  const jnvQualPct = Number(jnvQualSlider.value) / 100;
  const propensityPct = Number(propensitySlider.value) / 100;
  const campusBeds = Number(campusSizeSlider.value);

  document.getElementById("arpuVal").textContent = `₹${arpuLakhs.toFixed(2)} lakh`;
  document.getElementById("defQualVal").textContent = `${Math.round(defQualPct * 100)}%`;
  document.getElementById("jnvQualVal").textContent = `${(jnvQualPct * 100).toFixed(1)}%`;
  document.getElementById("propensityVal").textContent = `${(propensityPct * 100).toFixed(1)}%`;
  document.getElementById("campusSizeVal").textContent = `${campusBeds} beds`;

  // Bottom-up math (in lakh students, INR crore)
  // 1 lakh students * 1 lakh INR = 10^5 * 10^5 = 10^10 INR = 1,000 crore
  const defActivePoolL = 3.0; // 2.0L unique/yr * 1.5 yr avg prep
  const defStudentsL = defActivePoolL * defQualPct;
  const defRevCr = defStudentsL * arpuLakhs * 1000;

  const jnvPoolL = 19.0; // 19.0L appeared/yr (1-yr Class 5 sprint)
  const jnvStudentsL = jnvPoolL * jnvQualPct;
  const jnvArpuL = Math.max(0.9, arpuLakhs - 0.08); // slightly lower rural mix
  const jnvRevCr = jnvStudentsL * jnvArpuL * 1000;

  const purePrepStudentsL = defStudentsL + jnvStudentsL;
  const purePrepRevCr = defRevCr + jnvRevCr;

  // Spillover & Non-exam mass boarding (Classes 6 to 8 + migrant/discipline)
  const spilloverStudentsL = 2.85;
  const spilloverRevCr = spilloverStudentsL * arpuLakhs * 1000;
  const nonExamStudentsL = 2.0;
  const nonExamRevCr = nonExamStudentsL * Math.max(0.9, arpuLakhs - 0.03) * 1000;

  const expandedStudentsL = purePrepStudentsL + spilloverStudentsL + nonExamStudentsL;
  const expandedRevCr = purePrepRevCr + spilloverRevCr + nonExamRevCr;

  // Top-down UDISE+ math
  const cl35MassL = 62.5; // 6.26 cr * 15% afford * ~67% mass-market informal slice
  const cl38MassL = 130.0; // 12.63 cr * 15% afford * ~68% mass-market slice
  const tdCl35StudentsL = cl35MassL * propensityPct;
  const tdCl35RevCr = tdCl35StudentsL * arpuLakhs * 1000;
  const tdCl38StudentsL = cl38MassL * propensityPct;
  const tdCl38RevCr = tdCl38StudentsL * arpuLakhs * 1000;

  const head = document.getElementById("modelTableHead");
  const body = document.getElementById("modelTableBody");

  if (activeModel === "bottomup") {
    const campuses = Math.round((purePrepStudentsL * 100000) / campusBeds);
    document.getElementById("kpi1Title").textContent = "Pure prep boarding SAM";
    document.getElementById("kpi1Val").textContent = formatCrore(purePrepRevCr);
    document.getElementById("kpi1Sub").textContent = `${formatUSDFromCrore(purePrepRevCr)} across ${purePrepStudentsL.toFixed(2)} lakh students/yr`;

    document.getElementById("kpi2Title").textContent = "Expanded Classes 3 to 8 TAM";
    document.getElementById("kpi2Val").textContent = formatCrore(expandedRevCr);
    document.getElementById("kpi2Sub").textContent = `${formatUSDFromCrore(expandedRevCr)} across ${expandedStudentsL.toFixed(2)} lakh students/yr`;

    document.getElementById("kpi3Val").textContent = `${inr.format(campuses)} campuses`;
    document.getElementById("kpi3Sub").textContent = `At ${campusBeds} residential beds per school`;

    head.innerHTML = `
      <tr>
        <th>Bottom-up market layer</th>
        <th>Base demand pool</th>
        <th>Addressable students/yr</th>
        <th>Implied annual revenue</th>
        <th>USD equivalent</th>
      </tr>`;

    body.innerHTML = `
      <tr>
        <td>Defence-track prep (AISSEE, RMS, RIMC, UPSS)</td>
        <td>3.00L active student-yrs</td>
        <td>${defStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(defRevCr)}</td>
        <td>${formatUSDFromCrore(defRevCr)}</td>
      </tr>
      <tr>
        <td>Mass JNVST &amp; regional selective prep</td>
        <td>19.00L appeared/yr</td>
        <td>${jnvStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(jnvRevCr)}</td>
        <td>${formatUSDFromCrore(jnvRevCr)}</td>
      </tr>
      <tr>
        <td>Sub-total: Pure preparatory boarding SAM</td>
        <td>Classes 3 to 5 &amp; 7 to 8</td>
        <td>${purePrepStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(purePrepRevCr)}</td>
        <td>${formatUSDFromCrore(purePrepRevCr)}</td>
      </tr>
      <tr>
        <td>Unselected spillover &amp; Sainik-pattern retention</td>
        <td>Rejected AISSEE &amp; JNVST (Cl. 6 to 8)</td>
        <td>${spilloverStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(spilloverRevCr)}</td>
        <td>${formatUSDFromCrore(spilloverRevCr)}</td>
      </tr>
      <tr>
        <td>Non-exam informal, migrant &amp; discipline boarding</td>
        <td>Village-escape &amp; dual-earner HHs</td>
        <td>${nonExamStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(nonExamRevCr)}</td>
        <td>${formatUSDFromCrore(nonExamRevCr)}</td>
      </tr>
      <tr>
        <td>Total expanded mass-market boarding TAM</td>
        <td>Classes 3 to 8 (₹90k to ₹1.5L)</td>
        <td>${expandedStudentsL.toFixed(2)} lakh</td>
        <td>${formatCrore(expandedRevCr)}</td>
        <td>${formatUSDFromCrore(expandedRevCr)}</td>
      </tr>`;
  } else {
    const campuses = Math.round((tdCl35StudentsL * 100000) / campusBeds);
    document.getElementById("kpi1Title").textContent = "Top-down Classes 3 to 5 core";
    document.getElementById("kpi1Val").textContent = formatCrore(tdCl35RevCr);
    document.getElementById("kpi1Sub").textContent = `${formatUSDFromCrore(tdCl35RevCr)} across ${tdCl35StudentsL.toFixed(2)} lakh students/yr`;

    document.getElementById("kpi2Title").textContent = "Top-down Classes 3 to 8 expanded";
    document.getElementById("kpi2Val").textContent = formatCrore(tdCl38RevCr);
    document.getElementById("kpi2Sub").textContent = `${formatUSDFromCrore(tdCl38RevCr)} across ${tdCl38StudentsL.toFixed(2)} lakh students/yr`;

    document.getElementById("kpi3Val").textContent = `${inr.format(campuses)} campuses`;
    document.getElementById("kpi3Sub").textContent = `At ${campusBeds} residential beds per school`;

    head.innerHTML = `
      <tr>
        <th>Top-down demographic waterfall</th>
        <th>Classes 3 to 5 core</th>
        <th>Classes 3 to 8 expanded</th>
        <th>Primary source anchor</th>
      </tr>`;

    body.innerHTML = `
      <tr>
        <td>Total Indian enrolled students</td>
        <td>6.26 crore</td>
        <td>12.63 crore</td>
        <td>UDISE+ 2024-25 (Primary 10.44 cr; Upper Primary 6.37 cr)</td>
      </tr>
      <tr>
        <td>Affordability-qualified cohort (~15% of children)</td>
        <td>94.0 lakh</td>
        <td>1.90 crore</td>
        <td>HCES top 15% rural / 25% urban + PRICE ₹5L+ HHs</td>
      </tr>
      <tr>
        <td>Mass-market informal slice (₹5L to ₹15L HHs)</td>
        <td>62.5 lakh</td>
        <td>1.30 crore</td>
        <td>Excludes >₹15L urban HHs choosing ₹3L+ elite/CBSE options</td>
      </tr>
      <tr>
        <td>Boarding propensity (${(propensityPct * 100).toFixed(1)}% of qualified mass)</td>
        <td>${tdCl35StudentsL.toFixed(2)} lakh</td>
        <td>${tdCl38StudentsL.toFixed(2)} lakh</td>
        <td>Low early-age baseline lifted by exam arbitrage &amp; local deficits</td>
      </tr>
      <tr>
        <td>Implied annual revenue (at ₹${arpuLakhs.toFixed(2)}L/yr)</td>
        <td>${formatCrore(tdCl35RevCr)} (${formatUSDFromCrore(tdCl35RevCr)})</td>
        <td>${formatCrore(tdCl38RevCr)} (${formatUSDFromCrore(tdCl38RevCr)})</td>
        <td>Tightly validates bottom-up exam-funnel model</td>
      </tr>`;
  }
}

modelTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-model]");
  if (!btn) return;
  activeModel = btn.dataset.model;
  modelTabs.querySelectorAll(".seg-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderMarketModel();
});

[arpuSlider, defQualSlider, jnvQualSlider, propensitySlider, campusSizeSlider].forEach((el) =>
  el.addEventListener("input", renderMarketModel)
);
renderMarketModel();

// 5. Regional Supply Clusters
const clusterTabs = document.getElementById("clusterTabs");
clusterTabs.innerHTML = CLUSTERS.map(
  (c, i) => `
  <button type="button" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-cluster="${c.id}" class="seg-btn ${i === 0 ? "is-active" : ""}">
    ${c.name}
  </button>`
).join("");

function renderCluster(id) {
  const c = CLUSTERS.find((x) => x.id === id) || CLUSTERS[0];
  document.getElementById("clusterName").textContent = c.name;
  document.getElementById("clusterAnchor").textContent = c.anchor;
  document.getElementById("clusterCities").textContent = c.cities;
  document.getElementById("clusterModel").textContent = c.model;
  document.getElementById("clusterFee").textContent = c.feeRange;

  document.getElementById("clusterTableBody").innerHTML = c.operators
    .map(
      (op) => `
      <tr>
        <td>${op.name}</td>
        <td>${op.city}</td>
        <td>${op.type}</td>
        <td>${op.fee}</td>
        <td>${op.note}</td>
      </tr>`
    )
    .join("");
}

clusterTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-cluster]");
  if (!btn) return;
  clusterTabs.querySelectorAll(".seg-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderCluster(btn.dataset.cluster);
});
renderCluster(CLUSTERS[0].id);

// 6. Campus Unit Economics P&L Simulator
const bedsSlider = document.getElementById("bedsSlider");
function renderPnL() {
  const students = Number(bedsSlider.value);
  const revCr = (students * 1.2) / 100; // ₹1.20L/student
  const foodCr = revCr * 0.325;
  const staffCr = revCr * 0.285;
  const opsCr = revCr * 0.165;
  const ebitdaCr = revCr - foodCr - staffCr - opsCr;
  const capexCr = (students * 4.5) / 100;

  document.getElementById("bedsDisplay").textContent = `${students} students`;
  document.getElementById("pnlRev").textContent = `₹${revCr.toFixed(2)} cr`;
  document.getElementById("pnlFood").textContent = `- ₹${foodCr.toFixed(2)} cr`;
  document.getElementById("pnlStaff").textContent = `- ₹${staffCr.toFixed(2)} cr`;
  document.getElementById("pnlOps").textContent = `- ₹${opsCr.toFixed(2)} cr`;
  document.getElementById("pnlEbitda").textContent = `₹${ebitdaCr.toFixed(2)} cr / yr`;
  document.getElementById("pnlCapex").textContent = `₹${capexCr.toFixed(2)} cr (excl. land)`;
}
bedsSlider.addEventListener("input", renderPnL);
renderPnL();

// 7. Data Gaps List
document.getElementById("gapsList").innerHTML = DATA_GAPS.map(
  (g) => `
  <li>
    <strong>${g.title}</strong>
    <p>${g.detail}</p>
  </li>`
).join("");
