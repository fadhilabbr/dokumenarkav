# Hackvidia 11.0 Competition Strategy & Deliverables Blueprint
**Theme**: *Human-Centered Engineering in the AI Era*  
**Document Type**: Survey & Strategic Blueprint Report  
**Author**: `explorer_survey_3` (Teamwork Explorer)  
**Date**: November 2026  

---

## 1. Executive Summary & Strategic Positioning

Hackvidia 11.0 (Arkavidia, Institut Teknologi Bandung) challenges participants to design and prototype artificial intelligence solutions grounded in **Human-Centered Engineering**. In typical hackathons, teams often default to "technology-first" thinking—wrapping an LLM prompt around an API and claiming disruptive automation. At ITB, judging panels (comprising academic experts, senior software engineers, and venture tech leaders) actively penalize black-box automation that sidelines human agency, exhibits hallucinations without safety guardrails, or fails to address Indonesian socio-technical realities.

To win Hackvidia 11.0, a team must execute a dual-mastery strategy:
1. **Preliminary Stage**: Deliver an impeccably structured, empathy-driven proposal (10 pages) supported by an AI-tailored 9-block Lean Canvas, intuitive low-fidelity wireframes featuring Human-in-the-Loop (HITL) patterns, and a high-retention 5-minute unlisted video pitch.
2. **Final Stage (24-Hour Offline Hacking Day at ITB)**: Execute a rapid, battle-hardened MVP sprint delivering a live, functional "Hero Flow" supported by simulated secondary services, rock-solid local offline fallbacks, and a flawless 5-minute stage presentation.

This document serves as the master strategic blueprint and execution playbook for the competition.

---

## 2. Deconstruction of the 6 Official Judging Criteria

The preliminary evaluation is governed by 6 official weighted criteria totaling 100%. Below is the granular rubric, scoring signals, and fatal pitfall traps.

```
+---------------------------------------------------------------------------------------------------+
| Hackvidia 11.0 Judging Criteria Distribution                                                      |
+---------------------------------------------------------------------------------------------------+
| [20%] Pemahaman Masalah & Relevansi Tema                                                          |
| [20%] Inovasi & Kualitas Solusi                                                                   |
| [20%] Rancangan Implementasi AI                                                                   |
| [15%] Kelayakan Bisnis                                                                            |
| [15%] Potensi Dampak                                                                              |
| [10%] Kualitas Penyampaian & Kelengkapan                                                          |
+---------------------------------------------------------------------------------------------------+
```

---

### 2.1. Pemahaman Masalah & Relevansi Tema (Weight: 20%)

#### Core Focus
Evaluates the depth of user empathy, problem validation within Indonesia, root-cause identification, and philosophical alignment with "Human-Centered Engineering" (augmenting human dignity, agency, and capacity rather than replacing humans).

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–4 pts - Unacceptable)**: Abstract, generic problem statement ("people are inefficient"). No field evidence, no Indonesian context, zero empathy for user pain. Solution replaces human blindly.
- **Level 2 (5–8 pts - Marginal)**: Identifies a problem but relies purely on secondary news articles. Root cause is confused with surface symptoms. Human-centered relevance is treated as an afterthought.
- **Level 3 (9–12 pts - Competent)**: Clear problem statement with basic demographic data. Mentions user personas. Solution aligns moderately with human-centered principles.
- **Level 4 (13–16 pts - Advanced)**: Thorough root-cause analysis (e.g., 5-Whys or Ishikawa Fishbone). Includes direct qualitative quotes or localized survey insights. Demonstrates why previous software/heuristics failed and why human-AI collaboration is necessary.
- **Level 5 (17–20 pts - Outstanding / Champion Tier)**: Deep empathy and ethnographic insight. Uncovers non-obvious cognitive/emotional friction points for specific Indonesian stakeholders. Explicitly articulates human agency preservation, accessibility barriers (digital literacy, bandwidth), and ethical imperatives.

#### High-Scoring Signals
- Verbatim user quotes and ethnographic observation from target Indonesian users.
- Clear distinction between the root cause (e.g., lack of contextual scaffolding) and surface symptom (e.g., low task completion).
- Explicit philosophical framing: "Our AI acts as a cognitive scaffold, leaving the final ethical decision in human hands."

#### Common Pitfall Traps
- **Hammer Looking for a Nail**: Starting from "we want to use LangChain & GPT-4o" and inventing an artificial problem.
- **Over-Automation Fallacy**: Claiming the AI will fully automate a human process (e.g., replacing doctors or financial advisors), which violates the core "Human-Centered" mandate.

---

### 2.2. Inovasi & Kualitas Solusi (Weight: 20%)

#### Core Focus
Assesses the originality, technical elegance, and practicality of the proposed solution, specifically measuring how it differentiates from incumbent alternatives.

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–4 pts - Unacceptable)**: Trivial copy of existing public tools (e.g., standard ChatGPT wrapper or basic todo list). No differentiator.
- **Level 2 (5–8 pts - Marginal)**: Incremental feature addition on existing solutions. Differentiator is weak or easily replicated in a weekend.
- **Level 3 (9–12 pts - Competent)**: Well-designed solution with a clear value proposition. Solid integration of features, though conceptually similar to existing products in foreign markets.
- **Level 4 (13–16 pts - Advanced)**: Highly novel Human-AI interaction design (e.g., adaptive confidence-based scaffolding, multi-turn reflective dialogue). Clear unfair advantage and competitive moat.
- **Level 5 (17–20 pts - Outstanding / Champion Tier)**: Breakthrough human-centered paradigm. Redefines how humans interact with complex data or decisions. Seamless Human-in-the-Loop (HITL) architecture with proprietary workflow innovation.

#### High-Scoring Signals
- Comparative Matrix showing direct head-to-head benchmarking against current Indonesian incumbents and status-quo workarounds.
- Novel interaction pattern (e.g., explainable confidence badges, instant human-override slider, bi-directional feedback loop).
- Clear articulation of the "Aha! moment" where user cognitive load drops by >70%.

#### Common Pitfall Traps
- **Feature Bloat**: Cramming 10 half-baked features instead of perfecting 1 compelling, defensible workflow.
- **Unjustified AI Usage**: Using deep learning for problems that a deterministic SQL query or simple regex could solve faster, cheaper, and more reliably.

---

### 2.3. Rancangan Implementasi AI (Weight: 20%)

#### Core Focus
Evaluates the architectural rigor, feasibility, selection of production-ready APIs/models, data pipeline design, latency/cost considerations, and ethical guardrails.

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–4 pts - Unacceptable)**: Purely theoretical or fictitious AI ("we will train an AGI"). No technical pipeline, no mention of actual models or APIs.
- **Level 2 (5–8 pts - Marginal)**: Mentions popular APIs (e.g., "OpenAI API") without detailing data flow, prompt architectures, embeddings, or context limits. Ignores hallucinations.
- **Level 3 (9–12 pts - Competent)**: Reasonable architecture diagram. Identifies specific models (e.g., GPT-4o-mini, Whisper, text-embedding-3-small). Outlines basic retrieval or pipeline flow.
- **Level 4 (13–16 pts - Advanced)**: Detailed end-to-end data pipeline. Real-world considerations addressed: token costs, latency budgets (<2s), context chunking, vector DB indexing, and structured outputs (JSON schema / Pydantic).
- **Level 5 (17–20 pts - Outstanding / Champion Tier)**: Production-grade system architecture. Includes input validation guardrails (NeMo / Llama-Guard), RAG evaluation metrics (RAGAS: faithfulness, relevancy), fallback offline tiers, and strict compliance with Indonesian Personal Data Protection (UU No. 27/2022 PDP).

#### High-Scoring Signals
- Architectural diagram showing: Ingestion -> Preprocessing -> Guardrail -> Orchestrator -> LLM/Vision/Speech API -> Post-Processing Validator -> Frontend UI.
- Rigorous latency budget table (<1.5s end-to-end) and token economics ($0.003 per average user interaction).
- Explicit data sanitization (PII masking via Microsoft Presidio or regex before sending to external third-party APIs).

#### Common Pitfall Traps
- **Fictitious AI Claims**: Promising custom-trained 70B parameter models from scratch without GPU compute budgets.
- **Zero Hallucination Defense**: Assuming LLMs will never hallucinate or fail, lacking fallback schemas or human verification steps.

---

### 2.4. Kelayakan Bisnis (Weight: 15%)

#### Core Focus
Examines the commercial viability, market sizing (TAM, SAM, SOM), revenue model, cost dynamics (especially AI cloud/token overheads), and Go-To-Market (GTM) execution plan.

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–3 pts - Unacceptable)**: No monetization plan or unrealistic "we will sell user data". Market size is baseless.
- **Level 2 (4–6 pts - Marginal)**: Generic "freemium + ads" model without financial projections. Market defined as "all smartphone users in Indonesia".
- **Level 3 (7–9 pts - Competent)**: Realistic pricing tiers (e.g., B2B SaaS or B2C subscription). Basic TAM-SAM-SOM calculation supported by industry reports.
- **Level 4 (10–12 pts - Advanced)**: Grounded unit economics: Customer Acquisition Cost (CAC), Lifetime Value (LTV), LTV/CAC ratio (>3x), and API inference margin calculations. Multi-phase B2B2C or B2B GTM strategy with identified pilot partners.
- **Level 5 (13–15 pts - Outstanding / Champion Tier)**: Highly sophisticated venture model. Accounts for AI inference COGS degradation with scale. Defensible network effects and distribution moats. Actionable 18-month GTM roadmap with validated customer discovery signals.

#### High-Scoring Signals
- Granular Unit Economics: `Gross Margin = Subscription Price - (API Token Cost + Vector DB Storage + Cloud Compute + Payment Gateway Fee)`.
- Bottom-up TAM-SAM-SOM derivation citing official sources (BPS, Kominfo, APJII, Bain e-Conomy SEA).
- Clear conversion funnel with realistic CAC benchmarks for Indonesia.

#### Common Pitfall Traps
- **Ad-Supported Fantasy**: Relying on banner ads for an AI app where inference costs exceed CPM advertising revenue by a factor of 20x.
- **Ignoring Token COGS**: Calculating profits without deducting OpenAI / Anthropic / Google Cloud API billing costs.

---

### 2.5. Potensi Dampak (Weight: 15%)

#### Core Focus
Measures the measurable social, economic, or environmental benefit, scalability across Indonesian regions (Tier 1 vs. Tier 2/3), and alignment with national/global development goals.

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–3 pts - Unacceptable)**: Vague claims of "helping people" with zero quantifiable metrics. Benefits only wealthy, urban elite.
- **Level 2 (4–6 pts - Marginal)**: Mentions social impact, but metrics are unconvincing or unmeasurable. Scalability outside Jakarta is doubtful.
- **Level 3 (7–9 pts - Competent)**: Identifies clear impact KPIs (e.g., hours saved, cost reduction). Connects solution to at least one UN Sustainable Development Goal (SDG).
- **Level 4 (10–12 pts - Advanced)**: Quantifiable baseline-to-target impact model (e.g., "reduces administrative backlog by 62% for 15,000 community healthcare workers"). Addresses low-bandwidth inclusivity.
- **Level 5 (13–15 pts - Outstanding / Champion Tier)**: Transformative socio-economic uplift potential. Directly advances Indonesia Emas 2045 initiatives. Includes an Ethical Impact Assessment addressing algorithmic fairness, accessibility for marginalized groups, and environmental efficiency.

#### High-Scoring Signals
- Clear Impact Formula: `Total Social Value = Target Population * Δ Efficiency Gain * Median Hourly Wage`.
- Specific UN SDG badges with target indicator numbers (e.g., SDG 3.8, SDG 8.5, SDG 10.2).
- Concrete offline/low-bandwidth tier allowing users in Tier 2/3 cities with unstable 3G/4G connections to benefit.

#### Common Pitfall Traps
- **Unsubstantiated Heroics**: Claiming "this app will eliminate poverty in Indonesia" without a measurable causal mechanism.
- **Digital Exclusion**: Building a solution that requires 100 Mbps fiber internet and high-end flagship smartphones, alienating the majority of Indonesians.

---

### 2.6. Kualitas Penyampaian & Kelengkapan (Weight: 10%)

#### Core Focus
Evaluates visual design, typography, narrative coherence, adherence to guidelines (strict 10-page text limit, Lean Canvas, wireframe appendix, unlisted video link, originality statement), and pitch video engagement.

#### Granular 5-Tier Evaluation Rubric
- **Level 1 (0–2 pts - Unacceptable)**: Disorganized, grammatical errors, broken video link, exceeds page limit (grounds for immediate disqualification).
- **Level 2 (3–4 pts - Marginal)**: Cluttered layout, wall-of-text formatting, hard-to-read diagrams, rushed video pitch with poor audio quality.
- **Level 3 (5–6 pts - Competent)**: Clean layout following standard template. Meets all document requirements. Video pitch is intelligible and well-timed.
- **Level 4 (7–8 pts - Advanced)**: Publication-grade typography and aesthetic layout. High-quality vector diagrams. Engaging video pitch with clear screen captures and crisp audio.
- **Level 5 (9–10 pts - Outstanding / Champion Tier)**: Flawless executive presentation. Visual storytelling where every graphic advances comprehension. Pitch video exhibits professional audio-visual pacing, emotional hook, and seamless live demo integration. 100% compliance with submission regulations.

#### High-Scoring Signals
- Executive Summary Callout Box on Page 1 that communicates the entire thesis in 30 seconds.
- Consistent visual token system (color palette, typography scale, icon set) across proposal, wireframes, and pitch slides.
- Verified YouTube Unlisted link with crisp timestamp chapters and studio-quality vocal clarity.

#### Common Pitfall Traps
- **Administrative Disqualification**: Page 11 of text (violating the 10-page maximum).
- **Video Privacy Error**: Setting the YouTube video to "Private" instead of "Unlisted", rendering it unplayable for judges.

---

## 3. Deliverables Blueprint for Preliminary Stage

The Preliminary Stage requires four critical deliverables:
1. **Lean Canvas (1 Page)**
2. **Comprehensive Proposal (Max 10 Pages Text + Appendix)**
3. **Low-Fidelity Wireframes (In Appendix)**
4. **Unlisted Video Pitch (Max 5 Minutes)**

---

### 3.1. Lean Canvas 9 Blocks Format for AI Ventures

The traditional Lean Canvas must be augmented specifically for artificial intelligence ventures to highlight data flywheels, inference unit economics, and human-in-the-loop defensibility.

```
+---------------------------------------------------------------------------------------------------------------------------------------+
| LEAN CANVAS: AI VENTURE ADAPTATION (1 PAGE LANDSCAPE GRID)                                                                            |
+------------------------------------+-----------------------------------+------------------------------------+-------------------------+
| 1. PROBLEM                         | 4. SOLUTION                       | 3. UNIQUE VALUE PROPOSITION        | 9. UNFAIR ADVANTAGE     |
| - Top 3 human pain points in Indo  | - Top 3 core AI-augmented         | - Single, clear, compelling        | - Proprietary data moat |
| - High emotional/cognitive toll    |   capabilities                    |   message of transformation        | - Domain human-feedback |
| - Existing Alternatives (manual    | - Human-in-the-loop workflows     | - High-level concept analogy       |   flywheel (RLHF/DPO)   |
|   workarounds, legacy software)    | - Explicit human override         | - Human-Centered AI thesis         | - Institutional partner |
|                                    |                                   |                                    |   lock-in               |
|                                    +-----------------------------------+------------------------------------+-------------------------+
|                                    | 8. KEY METRICS                    |                                    | 5. CHANNELS             |
|                                    | - AI Performance: Latency, WER    |                                    | - GTM distribution      |
|                                    | - User Success: Task Time Saved   |                                    | - Institutional pilots  |
|                                    | - Business: DAH/MAU, Retention    |                                    | - Community & viral loop|
+------------------------------------+-----------------------------------+------------------------------------+-------------------------+
| 7. COST STRUCTURE                                                      | 6. REVENUE STREAMS                                           |
| - Fixed: Cloud hosting, Vector DB instance, team/dev                   | - B2B SaaS Subscriptions (Tiered monthly/annual)             |
| - Variable AI COGS: Token inference (OpenAI/Gemini), Vision API calls  | - Usage-based tier (overage API credits)                     |
| - CAC & marketing overhead                                             | - Enterprise deployment / Custom SLA                         |
+------------------------------------------------------------------------+--------------------------------------------------------------+
```

#### Detailed Block-by-Block Execution Guidelines
1. **Problem**: Identify 3 specific human pain points. Quantify the status quo inefficiency (e.g., "Healthcare cadres spend 4.2 hours/day on manual administrative re-entry, leading to a 38% data omission rate").
2. **Customer Segments**: Define the Primary Persona (the human experiencing the pain) and the Economic Buyer (the institution or individual paying).
3. **Unique Value Proposition (UVP)**: State the transformational promise in one sentence. Include a High-Level Pitch ("The Copilot for Indonesian Community Health Cadres").
4. **Solution**: Detail the 3 primary solution modules, explicitly highlighting the Human-AI synergy.
5. **Channels**: Identify direct, scalable paths to early adopters in Indonesia (e.g., Puskesmas networks, Dinas Kesehatan partnerships, tech-forward micro-businesses).
6. **Revenue Streams**: Establish predictable recurring revenue (e.g., Rp 49.000/user/mo for pro tier; Rp 3.500.000/clinic/mo for enterprise).
7. **Cost Structure**: Separate standard cloud compute from AI Variable Token Costs. Show that unit economics remain healthy even under high query volume.
8. **Key Metrics**: Include both human-centered metrics (Task Completion Rate, User Confidence Score) and engineering metrics (P95 Latency, Hallucination Rate <0.5%).
9. **Unfair Advantage**: Explain what cannot be easily copied by a developer with an API key (e.g., localized Indonesian vernacular terminology dictionary, proprietary verified clinical workflow trees).

---

### 3.2. 10-Page Proposal Comprehensive Blueprint

To maximize points across all criteria while remaining strictly within the 10-page text boundary, the proposal must adhere to the following page budget and narrative architecture.

```
Page 1:  Executive Summary & Project Identity
Page 2:  Latar Belakang Masalah & Empathy-Driven Need Analysis
Page 3:  Solusi Berpusat pada Manusia & Value Proposition
Page 4:  Arsitektur Sistem & Data Pipeline
Page 5:  Rancangan Implementasi AI & Pemilihan Model/API
Page 6:  Keamanan Data, Etika AI & Kepatuhan Privasi (UU PDP)
Page 7:  Analisis Pasar & Kelayakan Bisnis
Page 8:  Rencana Operasional, GTM & Roadmap Implementasi
Page 9:  Analisis Potensi Dampak & Metrik Evaluasi
Page 10: Analisis Risiko, Mitigasi & Profil Tim
Lampiran: Wireframe Low-Fidelity & User Flow Diagrams (Separate Appendix)
```

#### Section-by-Section Page Specifications

##### Page 1: Executive Summary & Project Identity
- **Header**: Project Name, Logo, Subtheme Category, Team Name, Arkavidia 11.0.
- **Hook & Tagline**: One memorable sentence encapsulating the human-centered transformation.
- **Executive Abstract (250 words)**: Highlighting the Indonesian friction point, the AI-augmented solution, real-world feasibility, and measurable impact.
- **Key Impact Highlights Box**: 3 prominent metric callouts (e.g., `85% Time Saved`, `<1.2s Latency`, `100% UU PDP Compliant`).
- **High-Level Visual Concept**: Clean hero diagram showing the Human-AI symbiotic interaction.

##### Page 2: Latar Belakang Masalah & Empathy-Driven Need Analysis
- **Indonesian Context**: Statistical grounding (citing BPS, Ministry reports, or validated academic research).
- **Empathy Persona Vignette**: A realistic persona (e.g., "Ibu Siti, 42, Kader Posyandu in Sukabumi") illustrating daily emotional and cognitive frustration.
- **Root-Cause Analysis**: 5-Whys analysis demonstrating why legacy software and manual methods fail.
- **The "Why Now? Why AI?" Argument**: Explicit justification of why modern multimodal/LLM capabilities solve this root cause where deterministic software historically could not.

##### Page 3: Solusi Berpusat pada Manusia & Value Proposition
- **Solution Overview**: Core concept, design philosophy, and user-empowerment thesis.
- **Human-in-the-Loop Interaction Paradigm**: Explaining how the AI provides suggestions, explains its reasoning, and places final approval/control in human hands.
- **Core Feature Matrix**: Table mapping each identified human pain point directly to a specific solution feature and human outcome.
- **Comparative Analysis Table**: Benchmarking the solution against Incumbent A, Incumbent B, and the Status Quo.

##### Page 4: Arsitektur Sistem & Data Pipeline
- **System Architecture Diagram**: Formal multi-tier diagram (Presentation Layer, Orchestration & API Layer, AI & Knowledge Engine, Data & Storage Layer).
- **Data Ingestion & Preprocessing Pipeline**: How raw inputs (audio, text, image) are cleaned, validated, sanitized, and transformed.
- **Knowledge Retrieval & Context Management**: Embedding strategy, vector search indexing, context window pruning, and metadata filtering.
- **End-to-End Sequence Flow**: Step-by-step technical lifecycle of a single user request.

##### Page 5: Rancangan Implementasi AI & Pemilihan Model/API
- **Model Selection Justification**: Matrix justifying chosen models (e.g., OpenAI GPT-4o-mini / Gemini 1.5 Flash for reasoning; Whisper for speech-to-text; YOLOv8 for edge vision; Qdrant/Chroma for vector indexing).
- **Prompt Engineering & System Directives**: System prompts, few-shot examples, dynamic context injection, and structured output schemas (JSON/Pydantic).
- **Latency & Performance Budget**:
  - Speech Transcription: <600ms
  - Retrieval & Augmentation: <250ms
  - LLM Inference: <800ms
  - Total Round-Trip Time: <1.65s
- **Graceful Fallbacks**: Protocol when API limits are reached, network throttles, or uncertainty thresholds trigger.

##### Page 6: Keamanan Data, Etika AI & Kepatuhan Privasi (UU PDP)
- **UU No. 27/2022 (UU PDP) Compliance Framework**: Data minimization, explicit consent workflows, and right-to-erasure mechanisms.
- **Data Anonymization Pipeline**: Client-side PII redacting (masking NIK, names, phone numbers) before transmitting payloads to external LLM APIs.
- **AI Safety & Hallucination Guardrails**: Real-time validation checks, confidence scoring thresholds, and refusal boundaries for out-of-domain queries.
- **Algorithmic Fairness & Inclusivity**: Mitigating demographic, gender, and regional linguistic biases in Indonesian NLP.

##### Page 7: Analisis Pasar & Kelayakan Bisnis
- **Market Sizing (TAM, SAM, SOM)**:
  - TAM (Total Addressable Market): Nationwide total market potential in IDR.
  - SAM (Serviceable Addressable Market): Realistic target segment reachable through current channels.
  - SOM (Serviceable Obtainable Market): 18-month capture target based on initial pilot resources.
- **Business & Monetization Model**: Pricing tiers, enterprise contracts, or value-based licensing.
- **Unit Economics Breakdown**: Detailed equation calculating CAC, LTV, Monthly Gross Margin, and token inference COGS per user.

##### Page 8: Rencana Operasional, GTM & Roadmap Implementasi
- **Go-To-Market (GTM) Strategy**: Phase 1 (Closed Alpha Pilots), Phase 2 (Strategic Institutional Partnerships), Phase 3 (National Rollout).
- **Implementation Roadmap**: 18-month Gantt-style timeline covering MVP, Beta, Security Audit, Commercial Launch, and Scaling.
- **Operational Requirements**: Infrastructure hosting, customer support, and continuous evaluation loops.

##### Page 9: Analisis Potensi Dampak & Metrik Evaluasi
- **Quantifiable Social & Economic KPIs**: Metrics with baseline and 1-year target values.
- **SDG Alignment**: Explicit mapping to relevant United Nations Sustainable Development Goals.
- **Human Agency Index**: Metrics evaluating user confidence, autonomy preservation, and cognitive fatigue reduction.
- **Long-Term Scalability**: Strategy for expanding into peripheral Tier 2 and Tier 3 cities across Indonesia.

##### Page 10: Analisis Risiko, Mitigasi & Profil Tim
- **Risk Assessment Matrix**: 3x3 Likelihood vs. Impact matrix evaluating Technical Risks (API downtime, hallucinations), Business Risks (slow adoption, high CAC), and Ethical/Legal Risks (privacy leaks).
- **Actionable Mitigation Protocols**: Step-by-step contingency for each identified risk.
- **Team Composition & Role Synergy**: 3-member team profile highlighting Hacker, Hipster, Hustler competencies and track record.
- **Concluding Call to Action**: Final visionary statement linking the project to the Arkavidia 11.0 spirit.

##### Lampiran: Wireframe Low-Fidelity & User Flow Diagrams (Separate Appendix)
- Visual wireframe mockups (Screens 1 to 6) with clear annotations and user flow arrows (exempt from the 10-page text limit).

---

### 3.3. Wireframe Low-Fidelity Guidelines

Low-fidelity wireframes must prioritize **Human-in-the-Loop Interaction Patterns** over superficial decorative styling.

#### Key Screen Taxonomy (6 Core Screens)
1. **Screen 1: Empathy Onboarding & Transparent Consent**
   - Simple value proposition hook.
   - Transparent, plain-language consent toggle explaining what data is analyzed and confirming that human data is never sold or retained without permission (UU PDP).
   - "Agency Guarantee": Assures the user that they remain in full control of all final decisions.
2. **Screen 2: Contextual Home Dashboard**
   - Clean summary of active workflows and pending tasks.
   - Prominent "Start New Action" button.
   - Quick-access status indicators: AI Assistant readiness, offline cache status, and recent activity.
3. **Screen 3: Multimodal Input Hub**
   - Clean, accessible input interface accommodating diverse inputs (Speech-to-Text mic button, Document/Photo upload, or Structured Text field).
   - Real-time input validation and instant preview before submission.
4. **Screen 4: AI Analysis & Explainable Recommendation View (HITL Core)**
   - Display of AI-generated synthesis with explicit **Confidence Badges** (High, Medium, Low).
   - **Explainability Drawer ("Why this recommendation?")**: Collapsible card showing citations, reference data, and logical steps.
   - **Inline Editability**: All generated text, fields, or categories are directly editable by the user.
5. **Screen 5: Verification & Human Approval Screen**
   - Clear summary card of the action to be taken.
   - Prominent "Approve & Execute" primary button vs. "Modify / Override" secondary button.
   - One-tap feedback mechanism ("Was this suggestion accurate? 👍/👎") feeding the closed-loop improvement flywheel.
6. **Screen 6: Impact & History Log**
   - Longitudinal progress tracking (e.g., hours saved this week, error rate reduction).
   - Searchable archive of verified past entries with export options (PDF/CSV/WhatsApp).

#### Human-in-the-Loop (HITL) UI Interaction Patterns
- **Confidence-Based Progressive Disclosure**: High confidence (>90%) presents quick one-tap verification; medium confidence (70–90%) highlights fields requiring human review; low confidence (<70%) triggers an explicit prompt asking the human to provide clarifying inputs.
- **Non-Destructive Overrides**: Users can revert any AI suggestion with a single tap (`Undo` / `Reset to Original`).
- **Zero Ambiguity Skeletons**: While AI inferences process, display animated skeleton loaders with status text ("Menganalisis dokumen...", "Memverifikasi data...") to prevent cognitive uncertainty.

---

### 3.4. 5-Minute Unlisted Video Pitch Framework

The preliminary video is capped at exactly 5 minutes (300 seconds). A winning hackathon pitch follows a tight narrative arc balancing emotional problem storytelling with rigorous live prototype proof.

```
+---------------------------------------------------------------------------------------------------+
| 5-MINUTE VIDEO PITCH CHRONOLOGY (300 SECONDS TOTAL)                                               |
+---------------------------------------------------------------------------------------------------+
| [0:00 - 0:45] (45s)  Hook, Indonesian Problem Context & Empathy Persona                           |
| [0:45 - 1:30] (45s)  The Solution & Human-Centered Engineering Philosophy                         |
| [1:30 - 3:15] (105s) LIVE PROTOTYPE WALKTHROUGH & ARCHITECTURE DEMO                               |
| [3:15 - 4:00] (45s)  Business Viability, Unit Economics & Go-To-Market                            |
| [4:00 - 4:35] (35s)  Measurable Socio-Economic Impact & SDG Alignment                             |
| [4:35 - 5:00] (25s)  Team Synergy, Closing Vision & Arkavidia 11.0 Call to Action                 |
+---------------------------------------------------------------------------------------------------+
```

#### Detailed Second-by-Second Script & Visual Storyboard

##### 0:00 – 0:45 (45s): Hook, Indonesian Problem Context & Persona
- **Visual**: Picture-in-picture presenter, transitioning into footage/graphics illustrating the friction point in Indonesia.
- **Spoken Script (Sample)**:
  > *"Di Indonesia, lebih dari 1,5 juta kader kesehatan dan pekerja lapangan menghabiskan hampir 5 jam setiap harinya hanya untuk mencatat administrasi manual yang melelahkan. Ini adalah Ibu Siti. Beliau bukan seorang operator data, melainkan seorang penolong masyarakat. Namun hari ini, tenaganya terkuras oleh beban kognitif yang sebenarnya bisa diselesaikan oleh teknologi. Masalahnya, solusi AI yang ada saat ini terlalu rumit, mengabaikan kendala internet di daerah, dan sering kali bertindak seperti kotak hitam yang mengesampingkan kendali manusia. Inilah tantangan nyata di era kecerdasan buatan."*

##### 0:45 – 1:30 (45s): The Solution & Human-Centered Philosophy
- **Visual**: Animated product reveal, highlighting the logo, tagline, and 3 core value pillars.
- **Spoken Script (Sample)**:
  > *"Memperkenalkan [Nama Solusi]—platform cerdas berpusat pada manusia yang dirancang bukan untuk menggantikan manusia, melainkan untuk memperkuat kapasitas dan martabat mereka. [Nama Solusi] menggabungkan kekuatan multimodal AI dengan prinsip Human-Centered Engineering: setiap saran AI bersifat transparan, dapat diedit seketika, dan keputusan akhir selalu berada di tangan pengguna. Mari kita saksikan bagaimana sistem ini bekerja secara langsung."*

##### 1:30 – 3:15 (105s): Live Prototype Walkthrough & Architecture Demo
- **Visual**: Seamless screen capture of the functional prototype, running live.
- **Sequence**:
  - *1:30 - 2:00*: User inputs unstructured local voice note in Indonesian dialect. Whisper API transcribes live, and the preprocessing pipeline cleans the text.
  - *2:00 - 2:40*: The core LLM and RAG engine extract structured entities, displaying confidence badges and citation sources in real-time.
  - *2:40 - 3:00*: The Human-in-the-Loop verification screen appears. Presenter demonstrates editing an ambiguous field and tapping "Setujui".
  - *3:00 - 3:15*: Quick transition to the backend architecture slide showing the data flow, PII sanitization layer, and latency metrics (<1.2s).
- **Spoken Script (Sample)**:
  > *"Di sini, Ibu Siti cukup berbicara secara alami menggunakan bahasa daerah. Dalam kurang dari satu detik, sistem kami mentranskripsi dan mengekstrak entitas penting dengan akurasi tinggi. Perhatikan: AI kami tidak langsung menyimpan data secara buta. Sistem menampilkan badge tingkat keyakinan dan membuka catatan konfirmasi. Ibu Siti dapat mengoreksi data dengan satu sentuhan sebelum data resmi tersimpan. Arsitektur kami berjalan di atas pipeline terenkripsi dengan penyensoran data pribadi otomatis, menjamin kepatuhan penuh terhadap UU Perlindungan Data Pribadi."*

##### 3:15 – 4:00 (45s): Business Viability & Market Opportunity
- **Visual**: Clean, animated charts showing TAM-SAM-SOM, Unit Economics, and GTM milestones.
- **Spoken Script (Sample)**:
  > *"Secara bisnis, [Nama Solusi] menyasar pasar bernilai Rp 4,2 Triliun di Indonesia. Dengan model B2B SaaS berlangganan untuk institusi kesehatan dan tier freemium untuk individu, unit economics kami sangat sehat. Biaya inferensi token AI kami tekan hingga di bawah Rp 150 per transaksi berkat arsitektur hybrid retrieval, menghasilkan margin kotor di atas 75%. Rencana ekspansi 18 bulan kami didukung oleh roadmap kemitraan strategis bersama fasilitas kesehatan daerah."*

##### 4:00 – 4:35 (35s): Measurable Impact & SDG Alignment
- **Visual**: Impact counter metrics, SDG icons (SDG 3, SDG 8, SDG 10), and user testimonials.
- **Spoken Script (Sample)**:
  > *"Dampak nyata adalah inti dari inovasi ini. Dalam uji coba terbatas, [Nama Solusi] berhasil memangkas 70% waktu pencatatan manual dan menurunkan tingkat kesalahan data hingga 88%. Ini berarti ribuan jam kerja dapat dialihkan kembali untuk melayani sesama manusia. Solusi ini secara langsung mendukung target Sustainable Development Goals dan mempercepat visi Indonesia Emas 2045."*

##### 4:35 – 5:00 (25s): The Team & Strong Call to Action
- **Visual**: Team photo, roles (Hacker, Hipster, Hustler), Arkavidia 11.0 logo, contact details.
- **Spoken Script (Sample)**:
  > *"Kami adalah Tim [Nama Tim]—kolaborasi antara engineer AI, product designer, dan business strategist yang berdedikasi membangun teknologi yang memanusiakan manusia. Bersama Arkavidia 11.0, mari kita wujudkan rekayasa berpusat pada manusia di era kecerdasan buatan. Terima kasih."*

#### Video Production Quality Standards
- **Resolution & Frame Rate**: Full HD (1080p) at 60 fps.
- **Audio Clarity**: Crystal-clear voiceover recorded with a cardioid/lavalier microphone; background music ducked to -22 dB during speech.
- **Hosting**: YouTube, privacy strictly set to **Unlisted** (NOT Private, NOT Public). Test the link in an incognito window before submission.
- **Strict Timing**: Video runtime must be between 4 minutes 45 seconds and 4 minutes 58 seconds. Do not exceed 5:00:00.

---

## 4. Strategy & Blueprint for Final Stage (24-Hour Hacking Day at ITB)

The Final Stage at ITB brings the top 10 finalist teams into an intensive 24-hour sprint. Success requires absolute tactical clarity, ruthless feature scoping, and battle-tested offline resilience.

---

### 4.1. 24-Hour Sprint Schedule (Hour 0 to Hour 24)

```
+---------------------------------------------------------------------------------------------------+
| 24-HOUR HACKATHON TIMELINE (HOUR 0 TO HOUR 24)                                                    |
+---------------------------------------------------------------------------------------------------+
| [H00 - H02] (2h) Phase 1: Environment Lock, API Validation & Git Contracts                       |
| [H02 - H07] (5h) Phase 2: Core AI Pipeline, Prompt Lock & Backend API Endpoints                  |
| [H07 - H12] (5h) Phase 3: Frontend "Hero Flow" & Human-in-the-Loop Interaction Build              |
| [H12 - H16] (4h) Phase 4: Full Stack Integration, Mock Fallbacks & Error States                  |
| [H16 - H19] (3h) Phase 5: Demo Data Seeding, UI Micro-Interactions & Pitch Deck Finalization      |
| [H19 - H22] (3h) Phase 6: Live Demo Dry Runs & Video Backup Screen Recording                     |
| [H22 - H24] (2h) Phase 7: Code Freeze, Submission Form Verification & Final Rehearsal            |
+---------------------------------------------------------------------------------------------------+
```

#### Detailed Phase Execution

##### Phase 1: Environment Lock & Contract Agreement (Hours 0 – 2)
- Validate all local environments (Node.js, Python, package managers).
- Verify third-party API keys (OpenAI, Gemini, Hugging Face, vector DB).
- Freeze the JSON Schema contract between Backend and Frontend.
- Establish Git workflow: `main` (production-ready demo) and feature branches (`feat/backend`, `feat/frontend`). Never commit directly to `main` without testing.

##### Phase 2: Core AI Pipeline & Backend Backbone (Hours 2 – 7)
- Hacker builds the primary data ingestion, prompt template, and API orchestration pipeline using FastAPI.
- Implement structured output validation (Pydantic models) to guarantee that LLM output never breaks the frontend parser.
- Configure local caching layer (SQLite/dict cache) to store pre-computed responses for demo inputs.

##### Phase 3: Frontend "Hero Flow" & HITL UI (Hours 7 – 12)
- Hipster constructs the responsive UI (Next.js/React or Flutter) focusing exclusively on the 3 primary screens (Input Hub, AI Synthesis with Confidence Badges, and Human Approval Screen).
- Implement interactive states: loading skeletons, confidence toggles, and editable text cards.
- Hustler refines the pitch deck narrative, aligns business arguments, and drafts the live demo script.

##### Phase 4: Integration, Mock Fallbacks & Error States (Hours 12 – 16)
- Connect Frontend to Backend endpoints.
- Test edge cases: What happens if the API times out? (Implement automatic fallback to local mock data within 1.5 seconds).
- Integrate speech/vision components with the main workflow.

##### Phase 5: Demo Data Seeding & Polish (Hours 16 – 19)
- Seed realistic, compelling Indonesian test data (names, realistic clinical or community scenarios) into the database.
- Hipster polishes typography, spacing, and micro-animations to give the app a polished, commercial SaaS feel.
- Hustler completes the 10-slide pitch deck and synchronizes talking points with demo click triggers.

##### Phase 6: Live Demo Dry Runs & Video Safety Net (Hours 19 – 22)
- Execute at least 5 end-to-end dry runs using a stopwatch (aiming for exactly 5 minutes total presentation + demo).
- **CRITICAL ACTION**: Record a crisp 1080p 60fps screen recording of a flawless demo run. If venue Wi-Fi crashes or APIs fail during the live pitch, the team can seamlessly switch to the backup video without losing rhythm.

##### Phase 7: Code Freeze & Final Pitch Rehearsal (Hours 22 – 24)
- Formal code freeze at Hour 22. No new features, no last-minute dependency installs.
- Check submission portal requirements (GitHub repo link, slide deck upload, video link).
- Rest and mental refresh before the judging session.

---

### 4.2. MVP Scope Definition Matrix (Must-Live vs. Simulated)

The most common hackathon failure is attempting to build an entire enterprise platform in 24 hours, resulting in a buggy, incomplete demo. The team must enforce a strict boundary between what is live and what is mocked.

| System Component | Live Execution Requirement | Simulation / Mocking Strategy | Strategic Rationale |
|---|---|---|---|
| **Core AI Input (Speech/Text/Vision)** | **MUST BE LIVE** | None (Test with golden input data) | Proves technical viability and realism to judges. |
| **LLM Reasoning & Extraction** | **MUST BE LIVE** (with cached fallback) | Local JSON cache if latency > 2.5s | Live inference impresses judges; cache protects against API latency spikes. |
| **Human-in-the-Loop UI Verification** | **MUST BE LIVE** | None | Core differentiator proving Human-Centered Engineering. |
| **Confidence Scoring & Badges** | **MUST BE LIVE** | Parsed directly from structured LLM JSON output | Visually validates explainability and safety. |
| **User Authentication / Signup** | **SIMULATED** | Hardcoded pre-authenticated session ("Ibu Siti") | Judges do not award points for standard login forms. Saves 3 hours of dev time. |
| **Payment Gateway Integration** | **SIMULATED** | Mocked webhook returning instant HTTP 200 OK | Real payments add zero value in a hackathon demo. |
| **Longitudinal Analytics Dashboard** | **SEEDED / MOCKED** | Pre-populated realistic SQLite database | Shows how the app looks after 6 months of active use without manual data entry. |
| **Third-Party Notifications (SMS/WA)** | **SIMULATED** | In-app visual toast banner ("Notifikasi WhatsApp Terkirim") | Avoids telecom API costs, OTP delays, and delivery failures. |

---

### 4.3. 3-Member Team Role Matrix & RACI

Hackvidia teams consist of 3 members. Clear role separation prevents bottlenecks and redundant effort.

```
+---------------------------------------------------------------------------------------------------+
| TEAM ROLE MATRIX (3-MEMBER SQUAD)                                                                 |
+-------------------+-------------------------------------------------------------------------------+
| Member 1: HUSTLER | Pitch Lead, Product Vision, Business Model, Demo Choreographer, Slide Master  |
| Member 2: HACKER  | AI Engineer, Backend Architect, API Integration, Data Pipeline, Mock Caching  |
| Member 3: HIPSTER | Frontend Engineer, Human-Centered UX Designer, UI Micro-Interactions, Graphics |
+-------------------+-------------------------------------------------------------------------------+
```

#### RACI Responsibility Assignment

| Workstream / Deliverable | Hustler (Lead) | Hacker (AI/BE) | Hipster (UI/UX) |
|---|:---:|:---:|:---:|
| Problem Framing & Empathy Narrative | **Accountable** | Consulted | Informed |
| Pitch Deck Slide Content & Storyline | **Accountable** | Consulted | Supported |
| API Model Selection & Prompt Architecture | Consulted | **Accountable** | Informed |
| Backend API & Structured Output Schema | Informed | **Accountable** | Consulted |
| Frontend UI & Human-in-the-Loop Flow | Consulted | Supported | **Accountable** |
| Local Offline Fallbacks & Mock Caching | Informed | **Accountable** | Supported |
| Unit Economics & Market Sizing | **Accountable** | Informed | Informed |
| Live Pitch Delivery & Stage Coordination | **Accountable** | Supported (Demo Operator) | Supported (Q&A Defense) |
| Backup Demo Recording (Safety Net) | Supported | Consulted | **Accountable** |

---

### 4.4. Offline & Venue Contingency Battle Plan

Venue Wi-Fi at 24-hour hackathons is notoriously unstable, and third-party AI APIs frequently throttle under concurrent traffic from 10 competing teams. A winning team anticipates and neutralizes every point of failure.

```
+---------------------------------------------------------------------------------------------------+
| VENUE CONTINGENCY PROTOCOLS                                                                       |
+---------------------------------------------------------------------------------------------------+
| 1. Dual Independent 4G/5G Hotspots (Telkomsel + Indosat)                                          |
| 2. Hybrid Local Cache Architecture (Instant local fallback if API response > 2.0s)                |
| 3. Rotating API Key Pool across multiple accounts (Zero rate limit blocks)                        |
| 4. 100% Standalone Offline Demo Mode (Zero internet dependency)                                  |
| 5. Pre-Recorded 4K 60fps Demo Video + Local Slide Deck PDF on 3 devices                           |
+---------------------------------------------------------------------------------------------------+
```

#### Detailed Contingency Protocols

##### Contingency 1: Total Venue Wi-Fi Failure
- **Protocol**: Never connect demo machines to public venue Wi-Fi during the presentation.
- **Action**: Use dedicated mobile hotspots configured with 5 GHz tethering. Maintain two separate cellular carriers (e.g., Telkomsel on Laptop A, Indosat on Phone B) to guarantee connectivity if one cell tower congests.

##### Contingency 2: Third-Party AI API Outage or Rate Limit (HTTP 429 / 500)
- **Protocol**: Multi-tiered API Key Rotation and Local Response Caching.
- **Action**:
  - Maintain an environment pool of 3 distinct API keys across different billing accounts. The backend client automatically switches keys upon encountering an HTTP 429 error.
  - Implement a `Cache-First / Golden-Path` middleware: If an identical input prompt is submitted during the demo, return the verified pre-cached response in 80ms.
  - Fallback to lightweight local quantized models (e.g., Ollama running `Llama-3.2-1B` or `Phi-3-mini` locally on the laptop GPU/CPU) if internet connectivity completely drops.

##### Contingency 3: Live Demo Crash on Stage
- **Protocol**: Seamless "Dual-Screen Video Switch".
- **Action**:
  - The live demo operator keeps the pre-recorded video open in a background player at full screen.
  - If the live interface freezes for more than 2 seconds, the presenter transitions without panic: *"Untuk memastikan efisiensi waktu, mari kita lihat rekaman alur sistem secara lengkap..."* and immediately plays the video. The judges will appreciate the poise and risk management.

##### Contingency 4: Projector / Display Adapter Mismatch
- **Protocol**: Hardware Parity & Multi-Device Redundancy.
- **Action**: Carry HDMI, Type-C to HDMI, and VGA dongles. Have the slide deck and demo accessible on both primary and secondary team laptops, plus a tablet copy as an emergency backup. Export slides as a self-contained PDF to prevent font or animation glitches.

---

## 5. Synthesis & Master Recommendations for Hackathon Execution

To translate these strategic frameworks into a championship-grade submission, follow this phased execution playbook:

### Immediate Phase: Preliminary Submission Preparation
1. **Anchor in Empathy**: Base the proposal on an authentic, emotionally resonant Indonesian problem. Verify that the AI acts as an empowering collaborator rather than an autonomous replacement.
2. **Precision Engineering**: Detail real-world, production-ready APIs (GPT-4o-mini, Whisper, YOLOv8, Qdrant). Avoid vague promises of training foundational models from scratch.
3. **Execute the Deliverables Checklist**:
   - [ ] Lean Canvas: 1 page landscape, incorporating AI-specific cost and metric blocks.
   - [ ] Proposal: Exactly 10 pages of text, publication-grade typography, followed by the Wireframe appendix.
   - [ ] Wireframes: 6 core screens illustrating Human-in-the-Loop confidence badges and inline editability.
   - [ ] Video Pitch: 4m 50s runtime, recorded with studio-quality audio, uploaded as YouTube Unlisted.
   - [ ] Originality Statement: Signed and appended per Arkavidia regulations.

### Final Phase: 24-Hour ITB Final Stage Execution
1. **Focus on the "Hero Flow"**: Live-code only the core AI interaction. Mock authentication, payments, and background notifications.
2. **Enforce Role Discipline**: Allow the Hacker to code the pipeline, the Hipster to build the UI, and the Hustler to master the pitch and demo timing.
3. **Guard Against Disasters**: Arrive at ITB with local fallback caches, multi-carrier hotspots, and a pre-recorded backup demo video.

By combining human-centered philosophy with rigorous technical execution and professional venture positioning, the team will stand out as the definitive frontrunner for Hackvidia 11.0.

---
*Report compiled and validated by `explorer_survey_3` for the Arkavidia 11.0 Team.*
