export const FX_RATE = 85;

export const GATEWAY_SCHOOLS = [
  {
    id: "jnv",
    category: "jnv",
    name: "Jawahar Navodaya Vidyalayas (JNVST)",
    campuses: "650 to 662 functional (+28 approved)",
    applicantsLabel: "19.22L appeared (24.67L registered)",
    applicantsNum: 1922000,
    seatsLabel: "47,252 to 50,000 (Class 6)",
    seatsNum: 48500,
    openSeatsNum: 48500,
    selectionRate: "2.5% of appeared",
    annualFee: "₹0 (Classes 6 to 8)",
    rule: "Minimum 75% rural quota; continuous Classes 3 to 5 study in the same district required.",
    sourceLabel: "PIB / NVS 2024",
    sourceUrl: "https://pib.gov.in"
  },
  {
    id: "old-sainik",
    category: "sainik",
    name: "Old Sainik Schools (AISSEE)",
    campuses: "33 MoD-managed schools",
    applicantsLabel: "1.53L to 1.80L total AISSEE",
    applicantsNum: 165000,
    seatsLabel: "3,110 Class 6 + 533 Class 9",
    seatsNum: 3643,
    openSeatsNum: 3643,
    selectionRate: "2.5% (Old Class 6 alone)",
    annualFee: "₹1.40L to ₹2.50L gross (scholarships apply)",
    rule: "67% home-state quota, 33% other states; co-educational entry at Class 6.",
    sourceLabel: "NTA / PIB 2023 to 2026",
    sourceUrl: "https://exams.nta.ac.in/AISSEE/"
  },
  {
    id: "new-sainik",
    category: "sainik",
    name: "New Sainik Schools (PPP / NSS)",
    campuses: "69 Class 6 & 19 Class 9 in 2026 (80+ approved)",
    applicantsLabel: "Shared via NTA AISSEE pool",
    applicantsNum: 0,
    seatsLabel: "9,617 Class 6 (3,850 open 40% route)",
    seatsNum: 9617,
    openSeatsNum: 3850,
    selectionRate: "7% to 9% combined AISSEE",
    annualFee: "Partner fees; MoD pays 50% up to ₹40k/yr",
    rule: "40% open AISSEE merit seats; up to 60% reserved for internal partner-school students.",
    sourceLabel: "PIB / MoD 2026",
    sourceUrl: "https://pib.gov.in"
  },
  {
    id: "rms",
    category: "military",
    name: "Rashtriya Military Schools (RMS CET)",
    campuses: "5 schools (Chail, Ajmer, Belgaum, Bengaluru, Dholpur)",
    applicantsLabel: "Large national defence-ward pool",
    applicantsNum: 80000,
    seatsLabel: "500+ total (350 Class 6; 150 Class 9)",
    seatsNum: 500,
    openSeatsNum: 500,
    selectionRate: "Under 2%",
    annualFee: "₹12,000 (OR) to ₹51,000 (Civilian)",
    rule: "70% JCO/OR wards, 20% Officers, only 10% Civilians (about 35 Class 6 seats nationally).",
    sourceLabel: "RMS Official",
    sourceUrl: "https://www.rashtriyamilitaryschools.edu.in"
  },
  {
    id: "rimc",
    category: "military",
    name: "RIMC, Dehradun",
    campuses: "1 Category A MoD institution",
    applicantsLabel: "Tens of thousands nationwide",
    applicantsNum: 40000,
    seatsLabel: "50 to 70/yr (Class 8 only, 2 terms)",
    seatsNum: 60,
    openSeatsNum: 60,
    selectionRate: "Under 0.5%",
    annualFee: "Heavily subsidized MoD fee",
    rule: "Pure state-quota merit; boys and girls aged 11.5 to 13 years.",
    sourceLabel: "RIMC Official",
    sourceUrl: "https://rimc.edu.in"
  },
  {
    id: "state-selective",
    category: "military",
    name: "State & Trust Selective Gateways",
    campuses: "UP Sainik (2), RKM (3), Simultala, Netarhat, Kittur",
    applicantsLabel: "1.5L to 3.0L gross (high overlap)",
    applicantsNum: 150000,
    seatsLabel: "1,000 to 1,400/yr combined",
    seatsNum: 1200,
    openSeatsNum: 1200,
    selectionRate: "Under 2%",
    annualFee: "₹0 to ₹18,000 (SAV) to trust fees",
    rule: "Strict state domicile (UP, Bihar, Jharkhand, Karnataka) or regional written + viva exams.",
    sourceLabel: "BSEB / RKM / UPSS",
    sourceUrl: "https://www.upsainikschool.org"
  }
];

export const FUNNEL_VIEWS = {
  all: {
    label: "All national & elite gateways",
    applicants: 2150000,
    applicantsText: "20 to 22 lakh unique appeared",
    seats: 63520,
    seatsText: "62,000 to 65,000 seats",
    unselected: 2086480,
    unselectedText: "20.5 to 21.5 lakh unselected/yr",
    selectPct: "2.9%",
    takeaway: "More than 97% of Class 5 exam takers miss a public gateway seat every year, creating both pre-exam boarding demand in Classes 3 to 5 and massive spillover demand in Classes 6 to 8."
  },
  jnv: {
    label: "Jawahar Navodaya Vidyalayas (JNVST)",
    applicants: 1922000,
    applicantsText: "19.22 lakh appeared (24.67L reg.)",
    seats: 48500,
    seatsText: "47,252 to 50,000 seats",
    unselected: 1873500,
    unselectedText: "18.75 lakh unselected/yr",
    selectPct: "2.5%",
    takeaway: "JNVST provides 10x the volume of AISSEE and offers 7 years of free residential schooling, but its same-district rural Classes 3 to 5 rule forces prep boarding schools to solve local enrollment compliance."
  },
  sainik: {
    label: "Sainik Schools & 69 New Sainik Schools",
    applicants: 165000,
    applicantsText: "1.53 to 1.80 lakh AISSEE candidates",
    seats: 13260,
    seatsText: "13,260 total (7,493 open external)",
    unselected: 151740,
    unselectedText: "1.40 to 1.67 lakh unselected/yr",
    selectPct: "8.0%",
    takeaway: "AISSEE families already budget for ₹1.4L to ₹2.5L Old Sainik School fees, making them the highest willingness-to-pay core buyers for ₹90k to ₹1.5L preparatory boarding."
  },
  military: {
    label: "RMS, RIMC & State Selective Gateways",
    applicants: 200000,
    applicantsText: "1.5 to 3.0 lakh gross (overlap with AISSEE/JNVST)",
    seats: 1760,
    seatsText: "1,500 to 2,000 seats",
    unselected: 198240,
    unselectedText: "1.5 to 3.0 lakh unselected gross",
    selectPct: "0.9%",
    takeaway: "Ultra-low acceptance rates at RIMC, RMS (90% defence wards), Simultala (120 seats), Netarhat (100 seats), and Ramakrishna Mission anchor high-prestige regional boarding hubs across North and East India."
  }
};

export const INCOME_BENCHMARKS = [
  { label: "Casual worker avg. (PLFS 2023-24)", monthly: 10000, note: "₹418/day (~₹1.2L/yr individual)" },
  { label: "Rural self-employed avg. (PLFS)", monthly: 11422, note: "₹1.37L/yr individual" },
  { label: "Urban self-employed avg. (PLFS)", monthly: 20055, note: "₹2.41L/yr individual" },
  { label: "Rural Top 10-20% HH spend (HCES)", monthly: 25934, note: "₹3.11L/yr spend (~₹4L to ₹5L HH cash)" },
  { label: "Urban Top 10-20% HH spend (HCES)", monthly: 40556, note: "₹4.87L/yr spend (~₹6L to ₹7L HH cash)" },
  { label: "Rural Top 5% HH spend (HCES)", monthly: 45617, note: "₹5.47L/yr spend (~₹7L to ₹9L HH cash)" }
];

export const CLUSTERS = [
  {
    id: "haryana",
    name: "Haryana & Palwal NCR",
    cities: "Palwal, Faridabad, Rewari, Mahendragarh",
    model: "Standalone residential coaching academies + partner schools",
    feeRange: "₹1.15L to ₹1.80L/yr",
    anchor: "67% home-state seat quota at Sainik School Kunjpura (Karnal) and Rewari fuels early Pre-Foundation enrollment from Classes 4 and 5.",
    operators: [
      { name: "Dev / Regional Defence Academies", city: "Palwal, HR", type: "Residential coaching + hostel", fee: "₹1,15,000 to ₹1,75,000", note: "6-month crash from ₹60k; 1-year full board from ₹1.15L." },
      { name: "Asian Defence Academy", city: "Haryana / NCR", type: "Residential coaching academy", fee: "~₹1,36,000", note: "Composite Class 6 and Class 9 Sainik & RMS residential batch." },
      { name: "Sukhoi Academy", city: "Faridabad / Multi-branch", type: "Residential coaching academy", fee: "₹1,20,000 to ₹1,80,000", note: "Boarding, coaching, PT, and OMR mock test regimen." },
      { name: "Vikramaditya Academy", city: "Palwal / Faridabad", type: "Day-boarding & residential", fee: "₹1,20,000 to ₹1,80,000", note: "Targeted AISSEE, RMS, and RIMC entrance batches." }
    ]
  },
  {
    id: "rajasthan",
    name: "Rajasthan Gurukul Belt",
    cities: "Sikar, Kuchaman City, Jaipur, Jodhpur",
    model: "Scaled integrated CBSE/RBSE Gurukul residential schools",
    feeRange: "₹90,000 to ₹1.90L/yr",
    anchor: "North India's densest integrated residential defence hub, drawing 9 to 11 year olds across multiple states and retaining unselected students through Class 12.",
    operators: [
      { name: "Royal Sainik School & Kuchaman Gurukuls", city: "Sikar / Kuchaman, RJ", type: "Integrated residential school", fee: "₹90,000 to ₹1,50,000+", note: "Non-AC/AC hostel tiers plus ₹15k to ₹30k one-time admission." },
      { name: "Prince Sainik School", city: "Sikar, RJ", type: "CBSE residential defence school", fee: "₹1,39,000 to ₹1,50,000+", note: "Mandatory boarding with ~30 students/section and ~₹10k admission." },
      { name: "Tagore Science Residential / Navjeevan", city: "Kuchaman / Sikar, RJ", type: "Integrated CBSE/RBSE + coaching", fee: "₹1,50,000 to ₹3,00,000", note: "Scales from defence foundation into NDA and JEE/NEET tracks." },
      { name: "Shaurya Bharat", city: "Jodhpur, RJ", type: "Integrated residential (Classes 4 to 12)", fee: "~₹1,90,000", note: "~₹90k hostel + ~₹60k tuition + ~₹40k uniform, meals, and extras." }
    ]
  },
  {
    id: "up-uk",
    name: "Uttar Pradesh & Uttarakhand",
    cities: "Lucknow, Dehradun, Meerut, Gorakhpur",
    model: "Bifurcated budget hostels (UP) and premium RIMC boarding (Dehradun)",
    feeRange: "₹80,000 to ₹3.00L/yr",
    anchor: "Anchored by UP Sainik Schools (Lucknow and Gorakhpur, strict UP domicile) in the mass tier and RIMC Dehradun in the upper tier.",
    operators: [
      { name: "Target Defence Academy", city: "Lucknow, UP", type: "Coaching + hostel", fee: "₹80,000 to ₹1,60,000+", note: "Hostel ₹60k to ₹84k/yr (₹5k to ₹7k/month) plus course fees." },
      { name: "Doon Sainik Academy", city: "Dehradun, UK", type: "Integrated RIMC/RMS boarding", fee: "₹2,50,000 to ₹3,00,000+", note: "Upper-tier benchmark including schooling, coaching, laundry, and medical." }
    ]
  },
  {
    id: "bihar-jh",
    name: "Bihar & Jharkhand",
    cities: "Patna, Gaya, Jamui, Ranchi",
    model: "Fragmented monthly-billing residential coaching hostels",
    feeRange: "₹1.44L to ₹2.16L/yr",
    anchor: "Intense aspiration for Simultala Awasiya Vidyalaya (120 seats), Netarhat (100 seats), Ramakrishna Mission Deoghar, and Sainik Schools Nalanda and Gopalganj.",
    operators: [
      { name: "Patna & Gaya Standalone Prep Hostels", city: "Patna / Gaya, BR", type: "Monthly residential coaching", fee: "₹1,44,000 to ₹2,16,000", note: "Billed at ₹12,000 to ₹18,000/month covering food, dorms, and test prep." },
      { name: "Simultala Awasiya Vidyalaya (Benchmark)", city: "Jamui, BR", type: "State govt residential", fee: "₹0 to ₹18,000", note: "Free to income-scaled topper factory; 120 Class 6 seats total." }
    ]
  },
  {
    id: "west-south",
    name: "Maharashtra & South India",
    cities: "Nashik, Satara, Pune, Vijayawada, Belagavi",
    model: "Legacy trust military schools & localized coaching camps",
    feeRange: "₹1.20L to ₹2.16L/yr",
    anchor: "Anchored by Bhonsala Military School (Nashik), Sainik Schools Satara, Korukonda, Bijapur, Kodagu, Kittur Rani Channamma (girls), and high-density state residential schools.",
    operators: [
      { name: "Bhonsala Military School", city: "Nashik, MH", type: "Trust-run military boarding", fee: "Trust-regulated boarding fee", note: "Separate boys and girls residential campuses starting Class 6." },
      { name: "Regional Pune / AP / KA Prep Hostels", city: "Pune / AP / Karnataka", type: "Standalone residential coaching", fee: "₹1,44,000 to ₹2,16,000", note: "Localized ₹12k to ₹18k/month Sainik and Navodaya boarding camps." }
    ]
  }
];

export const DATA_GAPS = [
  {
    title: "UDISE+ private unaided residential cross-tab",
    detail: "Public UDISE+ 2024-25 tables report 46,517 total residential schools and 3,39,583 private unaided schools separately, but do not publish the exact intersection without school-level micro-data extraction."
  },
  {
    title: "Official NTA AISSEE 2025 and 2026 appeared counts",
    detail: "NTA verified exam dates, center counts (527 in 2025; 464 in 2026 across 190 cities), and seat matrices (33 Old + 69 NSS Class 6 + 19 NSS Class 9). Coaching portals cited ~1,78,022 appeared in 2026; our sizing uses the verified 1.53L to 1.80L range."
  },
  {
    title: "Centralized applicant counts for smaller gateways",
    detail: "RMS CET, RIMC, UP Sainik Schools, Kittur, Simultala, Netarhat, and Ramakrishna Mission do not publish a single unified national applicant tally, making overlap with AISSEE and JNVST an informed estimate."
  },
  {
    title: "Ground-level leased Tier-3 hostel unit economics",
    detail: "Verified cost ratios draw from formal K-12 residential school benchmarks; exact bed leases and informal coaching teacher wages in Palwal, Kuchaman, or Patna require primary operator interviews."
  },
  {
    title: "Gated income sub-brackets and decile education spend",
    detail: "PRICE ICE 360° gates the exact ₹5L-₹10L vs ₹10L-₹15L household split, and MoSPI HCES 2023-24 summary releases do not tabulate per-decile rupee education spend."
  }
];
