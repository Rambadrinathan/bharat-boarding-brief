# Engineering & Product Handover: Multilingual Voice Screening Agent (50,000 → 5,000 Funnel)

**Prepared for:** Aryan  
**Repository:** https://github.com/Rambadrinathan/bharat-boarding-brief  
**Market Research Context:** [RESEARCH_REPORT.md](../RESEARCH_REPORT.md) | Live Brief: https://bharat-boarding-brief.web.app  
**Related Starter Files in This Folder:**
- [sample_question_bank.json](./sample_question_bank.json) — Trilingual (Hindi, English, Bengali) starter item bank with canonical answers & verbal variants
- [system_prompt_examiner.md](./system_prompt_examiner.md) — Production `gemini-3.8-live` examiner persona, guardrails, and `NON_BLOCKING` tool declarations

---

## 1. Executive Brief & Business Objective

We are building a **free, voice-first entrance screening agent** in **Hindi, English, and Bengali** for children (primarily **Classes 3–5, ages 8–11**, plus **Classes 6–8** lateral-entry aspirants) applying to our mass-market preparatory boarding school program (₹90,000–₹1.5 lakh/year full-board tier preparing youngsters for **JNV, Sainik Schools, New Sainik Schools, RMS, RIMC, and state selective residential schools**).

### Why Voice-First?
- **Target Audience Reality:** As documented in [RESEARCH_REPORT.md](../RESEARCH_REPORT.md), over **20 lakh Class 5 students/year** chase ~62,000–65,000 gateway boarding seats. Our target families are upper-informal, rural, semi-urban, farming, small-trade, remittance, and uniformed-service households across North and East India (Haryana, Rajasthan, UP, Bihar, Jharkhand, West Bengal, and pan-India).
- **Zero-Friction Top-of-Funnel:** Asking an 8- to 11-year-old child on a parent's budget Android phone to read dense text or type answers causes massive drop-off. A natural, encouraging **spoken oral examination** in Hindi, English, or Bengali removes literacy/typing friction and evaluates real mental agility, comprehension, and communication.

### Core Funnel Target
| Funnel Stage | Volume | Cost to Parent | Purpose |
| :--- | :--- | :--- | :--- |
| **Stage 1: Automated Voice Screening** *(This Build)* | **50,000 students** | **₹0 (Free)** | 7–9 minute adaptive trilingual voice assessment covering Arithmetic, Verbal Reasoning, Language Comprehension, and General Awareness/Grit. |
| **Stage 2: Shortlisted Cohort (Top 10%)** | **5,000 students** | Free / Nominal | Auto-selected via language- and grade-normalized composite score + anti-cheat clearance; invited to proctored video/in-person exam, scholarship test, and parent counseling. |
| **Stage 3: Waitlist / Nurture (Next 20%)** | **10,000 students** | ₹0 | Automated WhatsApp practice drills and retry invitations. |

---

## 2. Target User Constraints & Design Principles

Design every technical choice around these ground-truth Indian constraints:

1. **Age & Speech Patterns:** Candidates are **8 to 13 years old** (higher pitch, pauses while thinking mentally, self-corrections, shyness). The Voice Activity Detection (VAD) must **not interrupt a child who pauses 2–3 seconds to calculate `17 × 6` in their head**.
2. **Code-Switching & Regional Accents:** Real children do not speak textbook formal Hindi or Bengali. They say *"ek sau barah"* or *"one hundred twelve"*, *"chaar guna teen"*, or mix Bengali/Hindi with English numbers (*"fifty-six hobe"*). Both the Live Voice model and post-call scorer must accept **code-switched numerical and conceptual equivalents**.
3. **Noisy Home Environments:** Ceiling fans, TV background audio, siblings, and street noise are common. Use echo cancellation (`echoCancellation: true`, `noiseSuppression: true`, `autoGainControl: true`), plus a **Push-to-Talk fallback toggle** in the mobile web UI when ambient noise trips automatic VAD.
4. **Parent-Assisted Entry, Child-Only Exam:** A parent usually registers the phone number and hands the phone to the child. The system must explicitly verify **parental consent** first, then instruct the parent to stay silent while the child answers (backed by automated adult-prompting detection).
5. **Low-Bandwidth Android Devices:** Prioritize a lightweight **Mobile Web PWA** launched directly from a WhatsApp link (zero Play Store download), resilient to 3G/4G packet drops with session resumption. Add PSTN telephony as an optional Phase-2 fallback if rural data drop-off exceeds 20%.

---

## 3. End-to-End Assessment Flow (8–9 Minutes Max)

```mermaid
flowchart TD
    A["WhatsApp / Web Campaign Link<br/>(50,000 Free Registrations)"] --> B["Step 1: Parent Registration & OTP<br/>Child Grade (3-8), District/State, Language (HI/EN/BN)"]
    B --> C["Step 2: DPDP Act Parental Consent<br/>Checkbox + 5-sec Verbal Parent Consent"]
    C --> D["Step 3: Live Voice Exam (Gemini 3.8 Live)<br/>Adaptive 12-14 Questions (6-8 mins)"]
    D --> E1["Adaptive Early-Exit Check (After Q4)<br/>If 0/4 baseline -> Kind 4-min wrap-up"]
    D --> E2["Full Assessment Complete (Q12-Q14)<br/>Includes 2 'Explain How You Solved It' Probes"]
    E1 --> F["Step 4: Async Post-Call Scoring & Anti-Cheat Engine<br/>Rubric Score (0-100) + Integrity Flags"]
    E2 --> F
    F --> G["Step 5: Instant Encouraging Scorecard on WhatsApp"]
    F --> H["Step 6: Cohort Normalization & Cutoff Engine<br/>Select Top 5,000 (Top 10%) Stratified by Grade & Language"]
```

### Assessment Blueprint (Aligned to JNVST & AISSEE Skills, Voice-Native)
Because JNVST and AISSEE test Mental Ability, Arithmetic, Language, and GK—but paper-based figure-folding cannot be done purely by voice—the voice exam maps to **4 purely spoken domains**:

| Domain | Weight | # Items | What It Tests (Voice-Deliverable) | Sample Oral Probe |
| :--- | :--- | :--- | :--- | :--- |
| **1. Mental Arithmetic & Number Sense** | **30%** | 4 items (Adaptive L1→L3) | Speed calculation, unitary method, fractions, age/money/time word problems. | *"If 4 notebooks cost ₹60, how much will 7 notebooks cost?"* |
| **2. Verbal Logical Reasoning** | **30%** | 4 items (Adaptive L1→L3) | Number series, verbal analogies, odd-one-out, direction sense, simple seating/age logic. | *"2, 6, 12, 20... what number comes next, and why?"* |
| **3. Language Comprehension & Expression** | **20%** | 3 items | Agent reads a 3-sentence story in HI/EN/BN; asks 1 factual recall, 1 inference, 1 vocabulary/antonym question. | *"Why did the farmer wake up before sunrise in the story?"* |
| **4. General Awareness & Boarding Readiness** | **20%** | 3 items | Basic India geography/civics/science (2 scored items) + 1 open motivation/curiosity check (evaluates clarity & confidence). | *"Which planet is known as the Red Planet?"* + *"What excites you most about living and studying at a hostel?"* |

> **Important:** Include **2 randomized "Explain your reasoning" follow-ups** whenever a child answers a Level 2 or Level 3 math/logic question correctly. A child who solved `7 × 15 = 105` themselves can explain *"one book is 15 rupees, so 7 books is 105"*; a child whispered the answer by a parent stumbles immediately.

---

## 4. Recommended Technical Architecture

### Core Stack (Built on Gemini Live API)
Use **Google's Gemini Live API (`gemini-3.8-live`)** as the primary real-time voice engine because it supports **native audio-to-audio streaming** across 70+ languages (including Hindi, Indian English, and Bengali), sub-second latency, real-time input/output transcription, and **asynchronous non-blocking function calling**.

> **SDK Requirement (Critical):**
> - Python backend: `google-genai >= 2.3.0` (`pip install -U google-genai`)
> - JS/TS client/backend: `@google/genai >= 2.3.0` (`npm install @google/genai`)
> - **Never** use deprecated `google-generativeai` or `@google/generative-ai`, and **never** use legacy `gemini-2.0-flash-live-001` or `gemini-2.5-flash-native-audio-*` models.

```mermaid
flowchart LR
    U["Child + Parent<br/>Mobile Browser PWA<br/>(or PSTN Telephony)"] -- "WebRTC / WebSocket<br/>PCM 16kHz in / 24kHz out" --> GW["Voice Gateway / Token Server<br/>(LiveKit Cloud / Pipecat or<br/>Direct Ephemeral Token API)"]
    GW -- "Bidi WebSocket<br/>gemini-3.8-live" --> GL["Gemini 3.8 Live<br/>Native Audio + Input/Output Transcription<br/>+ NON_BLOCKING Tool Calls"]
    GW <-- "Deterministic Exam State" --> SM["Exam State Machine API<br/>(FastAPI / Node + Redis)"]
    SM <-- "Item Bank & Session Logs" --> DB[("PostgreSQL / Firestore<br/>+ GCS Audio Bucket")]
    DB --> GR["Async Post-Call Grader<br/>(Gemini Structured JSON +<br/>Deterministic Answer Matcher)"]
    GR --> DASH["Shortlist Admin Dashboard<br/>(50,000 -> 5,000 Cutoff Engine)"]
    GR --> WA["WhatsApp Business API<br/>(Scorecard + Stage 2 Invite)"]
```

### Critical Architectural Rules (Do Not Skip)

1. **Deterministic Backend State Machine (Never Let the LLM Free-Wheel the Exam):**
   - The voice model (`gemini-3.8-live`) is the **Examiner Interface**, NOT the source of truth for exam questions or final grades.
   - The backend holds the candidate's exam state (current question ID, grade band, difficulty level, elapsed seconds, wrong-answer streak) in Redis/DB.
   - The model calls `NON_BLOCKING` tools:
     - `get_next_question(session_id, previous_outcome)` → backend returns the exact next question text in the target language (`hi`/`en`/`bn`).
     - `record_answer(session_id, question_id, child_spoken_answer, response_latency_ms, explanation_summary, suspected_coaching_flag)` → backend logs the turn immediately.
     - `flag_session_event(session_id, event_type, note)` → logs language switches, severe background noise, adult voice intrusion, or child distress.
     - `complete_exam(session_id, completion_reason)` → closes session cleanly and triggers async grading.

2. **Two-Stage Scoring (Real-Time Adaptive Routing + Post-Call Audited Grading):**
   - *During call:* Gemini 3.8 Live only decides whether the answer sounds roughly right/wrong to adapt difficulty (`L1` → `L2` → `L3`) or trigger early exit after 4 consecutive misses.
   - *Post call (async worker):* Run a separate deterministic + structured-output LLM grader (e.g., Gemini Flash with JSON schema) over the **full finalized `input_transcription` + `output_transcription` + per-question latency** against the canonical answer key in `sample_question_bank.json`. This guarantees **100% consistent, auditable, bias-checked scoring** across all 50,000 candidates.

3. **Ephemeral Tokens & Media Transport:**
   - **Option A (Fastest MVP — Direct Browser WebSocket via Ephemeral Tokens):** Backend mints a short-lived single-use **Gemini Live Ephemeral Token** (`10-minute TTL`) after OTP + parent consent. Mobile browser streams `audio/pcm;rate=16000` via `AudioWorklet` directly to Gemini Live API using `@google/genai`, while tool calls hit your backend HTTPS endpoint. Zero media-server infrastructure cost!
   - **Option B (Production Resilience on Poor 3G/4G + Telephony Ready — LiveKit Agents or Pipecat):** Route mobile WebRTC (UDP, far better packet-loss recovery on rural Indian 4G than TCP WebSockets) and optional SIP telephony (**Exotel / Plivo / Voximplant**) through **LiveKit Agents** (`livekit-plugins-google`) or **Pipecat** connected to `gemini-3.8-live`. **Recommended for the 50,000-student production scale.**

4. **Gemini Live API Protocol Essentials:**
   - Enable both `input_audio_transcription` and `output_audio_transcription` in `LiveConnectConfig` (native audio models output `AUDIO` modality; transcripts come via transcription events).
   - Process **all parts** inside `serverContent.modelTurn.parts` (a single message can carry audio chunks, transcript, and tool calls together).
   - Flush the client audio playback queue immediately whenever `serverContent.interrupted === true`.
   - Use **Hybrid VAD** (`sendRealtimeInput({ audioStreamEnd: true })`) if offering a Push-to-Talk mode for noisy homes, and configure higher silence-duration thresholds (e.g., 1,500–2,000 ms) so thinking children are not cut off mid-calculation.
   - Enable **session resumption** handles to survive brief 4G tower handoffs without restarting the exam.

5. **Bengali & Hindi Dialect Verification Gate (Week 1 Mandatory Benchmark):**
   - Gemini 3.8 Live natively supports English, Hindi, and Bengali, including code-switching.
   - In Week 1, Aryan must run a **20-child audio benchmark** across rural Haryana/UP Hindi, West Bengal Bengali (rural & Kolkata accents), and Tier-2 Indian English.
   - **Fallback Plan:** If Bengali child-voice Word Error Rate (WER) or pronunciation naturalness underperforms on rural dialects, swap the Bengali track cleanly via Pipecat/LiveKit to a modular STT→LLM→TTS pipeline using **Sarvam AI (Saarika/Bulbul)** or **Google Cloud Chirp 3 + Gemini text reasoning** without changing the Exam State Machine or Scoring Pipeline!

---

## 5. Child Safety, Anti-Cheating & Legal Compliance (India)

Because candidates are minors (ages 8–13), these controls are mandatory before public launch:

### A. India DPDP Act 2023 (Verifiable Parental Consent)
- No child under 18 can have voice data processed without **verifiable parental consent**.
- **Required flow:** Parent enters their own mobile number → verifies via SMS/WhatsApp OTP → checks explicit consent notice (available in Hindi, English, Bengali) → speaks a 5-second verbal confirmation (*"Main [Parent Name], apne bacche [Child Name] ke voice test ke liye sahmati deta/deti hoon"*) logged with timestamp before the child's exam begins.
- **Data Minimization & Retention:** Auto-expire raw audio recordings from Cloud Storage after **60 days** (keep only anonymized transcripts, scores, and audit flags for shortlist verification). Zero third-party ad/analytics pixels on the exam screen.

### B. Anti-Cheating & Parent-Prompting Controls
At 50,000 free remote screenings, **15%–30% of families will attempt to help their child** unless deterred. Build four lightweight defenses:
1. **Item Pool Randomization:** Maintain **3–4 equivalent variants per difficulty slot** (minimum **120–150 items per language** across Grades 3–5 and 6–8) so siblings or classmates in the same village do not get identical questions.
2. **Mandatory "How Did You Solve It?" Probes:** Automatically ask the child to explain their step-by-step method on **2 randomly selected correct L2/L3 items**. Score coherence in the post-call grader.
3. **Acoustic & Timing Integrity Flags:**
   - Flag **multi-speaker / low-pitch adult voice presence** during the child's answer window (audio pitch/energy heuristics or Gemini Live multimodal acoustic cue in `flag_session_event`).
   - Flag **suspicious latency patterns** (e.g., 8 seconds of dead silence/muffled whisper followed by an instant flawless complex answer).
   - Flag **duplicate phone / device / IP clusters** (limit 1 free attempt per child; max 2 attempts per phone number for genuine siblings).
4. **Integrity Score Gate:** Candidates with `integrity_flag = HIGH_RISK` are **excluded from automatic Top 5,000 selection** and routed either to manual audio spot-check or a required Stage 2 live proctored video test.

---

## 6. Scale, Concurrency & Cost Model (50,000 Free Screenings)

### Traffic & Concurrency Profile
- **Campaign Volume:** 50,000 completed screenings over a 30–45 day intake window.
- **Daily Average:** ~1,100–1,700 sessions/day.
- **Peak Concurrency:** Indian parent-assisted exams spike sharply between **5:00 PM and 9:30 PM IST** and on Sundays (plus after WhatsApp/school-camp blasts). Plan infrastructure for **200–350 concurrent active voice sessions** (autoscaling Cloud Run / LiveKit pods).

### Cost Optimization Levers (Keeping the Free Funnel Economically Viable)
At 50,000 × 8 minutes = **400,000 total audio minutes**:
1. **Adaptive Early-Exit Cutoff (Saves 25%–35% of API minutes):** If a child scores `0/4` on initial L1 baseline items, warmly congratulate them and conclude at ~4 minutes instead of running all 14 items → drops average session length from 8 mins to **~5.8 mins (~290,000 total minutes)**.
2. **Mobile Web PWA First, Telephony Second:** Serving via Mobile WebRTC/WebSocket avoids Indian PSTN telephony fees (~₹0.50–₹1.00/min = ₹1.5L–₹3.0L saved across 50k candidates). Reserve PSTN inbound/outbound callback strictly for rural camps or callback retries.
3. **Hard Session Cap & Abuse Protection:** Enforce a strict **9-minute hard disconnect timer** server-side and SMS/WhatsApp OTP gating before minting any Gemini Live ephemeral token so bots cannot drain API quota.
4. **Unit-Economics Sanity Check against Customer LTV:** From [RESEARCH_REPORT.md](../RESEARCH_REPORT.md), one enrolled boarding student pays **₹1.20 lakh/year** (~₹24,000–₹36,000 annual EBITDA) and stays 1.5–5 years. Even if screening 50,000 candidates costs ₹15–₹25 per screening (~₹7.5L–₹12.5L total campaign compute) and converts just **500–1,000 enrolled students** from the 5,000 shortlist, the **Customer Acquisition Cost (CAC) is only ₹750–₹2,500 per enrolled student (<2% of Year-1 fee)**—extraordinarily attractive! *(Verify exact current Gemini 3.8 Live audio token pricing on Google AI Studio during Week 1 before setting campaign budgets.)*

---

## 7. Data Schema & 50,000 → 5,000 Shortlisting Rubric

### Core Database Tables (PostgreSQL or Firestore)
```sql
-- 1. Candidate & Family Profile (captures JNV/Sainik quota metadata)
candidates (
  id UUID PRIMARY KEY,
  parent_phone_hash TEXT NOT NULL,
  child_name TEXT NOT NULL,
  grade INT CHECK (grade BETWEEN 3 AND 8),
  age_years NUMERIC(3,1),
  language_code TEXT CHECK (language_code IN ('hi', 'en', 'bn')),
  district TEXT,
  state TEXT,
  rural_school_flag BOOLEAN,        -- Critical for JNV 75% rural quota tracking
  target_exam TEXT,                 -- 'JNV' | 'SAINIK' | 'RMS_RIMC' | 'GENERAL'
  consent_verified_at TIMESTAMPTZ,
  consent_audio_uri TEXT
);

-- 2. Exam Sessions
exam_sessions (
  id UUID PRIMARY KEY,
  candidate_id UUID REFERENCES candidates(id),
  status TEXT,                      -- 'IN_PROGRESS' | 'COMPLETED' | 'EARLY_EXIT' | 'DROPPED'
  language_used TEXT,
  channel TEXT,                     -- 'WEB_PWA' | 'TELEPHONY'
  duration_seconds INT,
  raw_audio_uri TEXT,               -- Lifecycle policy: auto-delete after 60 days
  score_arithmetic NUMERIC(5,2),    -- 0..30
  score_reasoning NUMERIC(5,2),     -- 0..30
  score_language NUMERIC(5,2),      -- 0..20
  score_gk_readiness NUMERIC(5,2),  -- 0..20
  composite_score NUMERIC(5,2),     -- 0..100
  normalized_percentile NUMERIC(5,2),
  integrity_status TEXT,            -- 'CLEAN' | 'REVIEW' | 'FLAGGED_COACHING'
  shortlist_tier TEXT               -- 'TOP_5000' | 'WAITLIST' | 'NURTURE'
);

-- 3. Per-Question Audit Trail
question_responses (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES exam_sessions(id),
  question_id TEXT NOT NULL,
  domain TEXT NOT NULL,
  difficulty INT CHECK (difficulty BETWEEN 1 AND 3),
  child_transcript TEXT,
  explanation_transcript TEXT,
  latency_ms INT,
  is_correct BOOLEAN,
  partial_credit NUMERIC(3,2),
  grader_rationale TEXT,
  anomaly_flags JSONB               -- e.g. {"adult_voice": false, "long_pause_spike": true}
);
```

### Fair 50,000 → 5,000 Shortlisting Normalization
**Do NOT apply a single raw cutoff score across all 50,000 candidates.** Younger kids (Class 3) will naturally score lower than Class 7 kids, and minor ASR differences across Bengali, Hindi, and English can create 2–4 point systematic shifts.
- Compute **Z-scores / Percentiles within each `(grade_band, language_code)` stratum** (e.g., `Class 5 × Bengali`, `Class 5 × Hindi`, `Class 5 × English`).
- Filter out `integrity_status = FLAGGED_COACHING` (route borderline cases to human 60-second audio spot-check).
- Select the **Top 10% (`5,000` candidates)** proportionally across strata (with configurable quota sliders in the Admin Dashboard for target districts/states like Haryana, Rajasthan, UP, Bihar, and West Bengal).

---

## 8. 6-Week Build Roadmap for Aryan

| Week | Deliverable | Exit Criteria / Sign-Off |
| :--- | :--- | :--- |
| **Week 1** | **Trilingual Prototype & Dialect Benchmark** | Working `gemini-3.8-live` web voice prototype + expanded 120-item question bank (`hi`/`en`/`bn`). Tested with 20 real children (ages 8–12) across noisy rooms; measure Hindi, English, and Bengali ASR accuracy & latency (<1.2s turn response). Decide if Bengali uses native Live API or Sarvam/Chirp fallback. |
| **Week 2** | **Exam State Machine & DPDP Consent Flow** | Mobile PWA with WhatsApp/SMS OTP, DPDP parental consent screen + 5s audio capture, Ephemeral Token / LiveKit session server, and all 4 `NON_BLOCKING` tools wired to Postgres/Firestore. |
| **Week 3** | **Post-Call Grader, Anti-Cheat & WhatsApp Scorecard** | Async structured JSON grader scoring transcripts vs. canonical keys; 2x "explain your method" probe logic; coaching-whisper & latency-spike flags; automated WhatsApp scorecard template in HI/EN/BN. |
| **Week 4** | **Load Testing & Admin Shortlist Dashboard** | Synthetic load test at **250 concurrent voice sessions**; Admin dashboard showing live funnel metrics, audio spot-check player for flagged sessions, and one-click stratified `Top 5,000` CSV/WhatsApp export. |
| **Week 5** | **500-Student Closed Field Pilot** | Run 500 real students across Hindi (Haryana/UP/Bihar), Bengali (WB), and English cohorts. Audit 50 random recordings by human teachers against AI scores (target **>90% inter-rater agreement**). Tune VAD silence timers & adaptive early-exit threshold. |
| **Week 6** | **Production Launch (50,000 Funnel)** | Staged rollout (5k → 15k → 30k) with live concurrency alerts, budget circuit-breakers, and daily Top-10% shortlist delivery to the admissions counseling team. |

---

## 9. Open Decisions to Align on Before Week 2

1. **Grade Focus for Batch 1:** Are all 50,000 screenings targeting **Classes 3–5** (Class 6 JNV/Sainik prep), or a combined **Classes 3–8** cohort?
2. **Telephony Requirement:** Should v1 launch strictly as a **Mobile Web PWA via WhatsApp link** (recommended for speed & cost), or do we need a **toll-free PSTN phone number** on Day 1 for feature-phone parents?
3. **Human Audit Threshold:** What % of the Top 5,000 shortlist should receive a quick 60-second human audio review before sending Stage 2 invitations (recommended: 100% of `REVIEW`-flagged + 5% random sample of `CLEAN`)?
4. **Firebase / GCP Project Hosting:** Deploy the voice-screening backend and PWA under the existing GCP/Firebase organization (`bharat-boarding-brief` or a dedicated new production project)?
