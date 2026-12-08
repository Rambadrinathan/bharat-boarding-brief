# Bharat Boarding Brief

Interactive research brief, market-sizing model, and voice-screening engineering handover for India's mass-market private preparatory boarding school opportunity (₹90,000 to ₹1.5 lakh/year full board) feeding into Jawahar Navodaya Vidyalayas (JNV), Sainik Schools, New Sainik Schools (PPP), Rashtriya Military Schools (RMS), RIMC, and state selective residential schools.

- **Live site (Firebase Hosting):** https://bharat-boarding-brief.web.app
- **Full market research monograph:** [RESEARCH_REPORT.md](./RESEARCH_REPORT.md)
- **Voice Screening Agent Handover (for Aryan — 50,000 → 5,000 Funnel in Hindi, English & Bengali):**
  - [handover-aryan/HANDOVER_VOICE_SCREENING_AGENT.md](./handover-aryan/HANDOVER_VOICE_SCREENING_AGENT.md) — Complete product, Gemini Live API architecture, DPDP compliance, anti-cheating, scale/cost model & 6-week roadmap
  - [handover-aryan/sample_question_bank.json](./handover-aryan/sample_question_bank.json) — Trilingual starter item bank (HI/EN/BN) with canonical answers & reasoning probes
  - [handover-aryan/system_prompt_examiner.md](./handover-aryan/system_prompt_examiner.md) — Production `gemini-3.8-live` examiner prompt & `NON_BLOCKING` tool schemas

## Run the research brief locally

```bash
node server.mjs
# Open http://127.0.0.1:4173
```

## Deploy updates to Firebase Hosting

Pushes to `main` deploy automatically via GitHub Actions (`.github/workflows/firebase-hosting-merge.yml`). For manual deploys:

```bash
npx -y firebase-tools@latest deploy --only hosting
```
