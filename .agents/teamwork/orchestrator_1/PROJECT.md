# Project: Hackvidia 11.0 Master Plan & Deliverables Blueprint

## Architecture
- **Competition**: Hackvidia 11.0 (Arkavidia - Institut Teknologi Bandung)
- **Theme**: "Human-Centered Engineering in the AI Era"
- **Target Deliverables**:
  1. Five separate subtheme exploration plans (`plan_daily_living.md`, `plan_health_wellbeing.md`, `plan_inclusive_access.md`, `plan_learning_growth.md`, `plan_community_impact.md`) in `d:\projects_vsssl\ARKAVIDIA\`
  2. Master comparison and selection plan (`plan_overview.md` and `plan.md`) in `d:\projects_vsssl\ARKAVIDIA\`
  3. Preliminary Stage Deliverables Blueprint (Lean Canvas, 10-page proposal structure, AI architecture, wireframes, 5-min video script) for the winning idea (TuliSapa AI)
  4. Final Stage 24-Hour Hacking Day Strategy & ITB offline execution plan

## Feature Inventory
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Plan Daily Living | Human-centered AI plan for personal productivity & finance (SakuSobat AI) | M1 | ORIGINAL_REQUEST §R1 |
| 2 | Plan Health & Wellbeing | Human-centered AI plan for mental & physical wellbeing (SobatTenang AI) | M1 | ORIGINAL_REQUEST §R1 |
| 3 | Plan Inclusive Access | Human-centered AI plan for vulnerable groups & disability (TuliSapa AI) | M1 | ORIGINAL_REQUEST §R1 |
| 4 | Plan Learning & Growth | Human-centered AI plan for personalized Socratic growth (Naluri AI) | M1 | ORIGINAL_REQUEST §R1 |
| 5 | Plan Community Impact | Human-centered AI plan for grassroots community challenges (KaderAsih AI) | M1 | ORIGINAL_REQUEST §R1 |
| 6 | Master Evaluation Matrix | Explicit 6-criteria scoring matrix across all 5 subtheme concepts | M2 | ORIGINAL_REQUEST §R2 |
| 7 | Winning Idea Justification | Objective quantitative & qualitative justification for top recommendation | M2 | ORIGINAL_REQUEST §R2 |
| 8 | Lean Canvas 9 Blocks | Complete 9-block Lean Canvas for recommended venture | M3 | ORIGINAL_REQUEST §R3.1 |
| 9 | 10-Page Proposal Structure | Comprehensive section-by-section breakdown & content strategy | M3 | ORIGINAL_REQUEST §R3.2 |
| 10 | Technical AI Architecture | Real-world third-party AI pipeline, data flow, and UU PDP privacy | M3 | ORIGINAL_REQUEST §R3.3 |
| 11 | Lo-Fi Wireframe Specs | 6-screen taxonomy, user flow, and Human-in-the-Loop interaction patterns | M3 | ORIGINAL_REQUEST §R3.4 |
| 12 | 5-Minute Video Pitch Script | Second-by-second unlisted YouTube video script & storyboard | M3 | ORIGINAL_REQUEST §R3.5 |
| 13 | 24-Hour Hacking Schedule | Hourly sprint roadmap (H0-H24) for ITB Final Stage | M4 | ORIGINAL_REQUEST §R4 |
| 14 | MVP Scope & Demo Strategy | Hero Flow live execution vs secondary mocked components | M4 | ORIGINAL_REQUEST §R4 |
| 15 | Team Role Distribution | 3-member RACI matrix (Hustler, Hacker, Hipster) | M4 | ORIGINAL_REQUEST §R4 |
| 16 | Offline Venue Contingency | Defense against venue WiFi failure, API rate limits, and fallback models | M4 | ORIGINAL_REQUEST §R4 |
| 17 | Quality & Integrity Audit | Full multi-agent review, challenger validation, and forensic audit | M5 | Acceptance Criteria |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | 5 Subtheme Plans | Author `plan_daily_living.md`, `plan_health_wellbeing.md`, `plan_inclusive_access.md`, `plan_learning_growth.md`, `plan_community_impact.md` | Survey | DONE |
| M2 | Master Evaluation Matrix | Author `plan_overview.md` & `plan.md` with 6-criteria comparison and winner selection | M1 | DONE |
| M3 | Preliminary Stage Blueprint | Author complete Lean Canvas, 10-page proposal, AI architecture, wireframes, and video script | M2 | DONE |
| M4 | Final Stage 24-Hour Strategy | Author 24-hour sprint roadmap, MVP matrix, RACI, and offline contingency | M3 | DONE |
| M5 | Quality Review & Audit | Independent Reviewers, Challengers, and Forensic Integrity Auditor pass | M4 | DONE |

## Interface Contracts
- All deliverable markdown documents live directly in `d:\projects_vsssl\ARKAVIDIA\`
- Consistent Indonesian terminology and clear professional structure
- No fictitious or unreleased AI models: only verifiable, production-ready APIs (MediaPipe, OpenAI GPT-4o-mini, Gemini 1.5 Flash, edge-tts, Whisper, Ollama)
- Full alignment with Hackvidia 11.0 Guidebook scoring criteria

## Code Layout
- Root directory: `d:\projects_vsssl\ARKAVIDIA\`
  - `plan_daily_living.md`
  - `plan_health_wellbeing.md`
  - `plan_inclusive_access.md`
  - `plan_learning_growth.md`
  - `plan_community_impact.md`
  - `plan_overview.md`
  - `plan.md`
- Metadata directory: `d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\`
  - `ORIGINAL_REQUEST.md`
  - `orchestrator_1/` (BRIEFING.md, progress.md, DISPATCH.md, PROJECT.md, GATE_STATUS.md, handoff.md)
  - Subagent working folders
