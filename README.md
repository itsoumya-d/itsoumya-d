<div align="center">

# Soumya Debnath

### Founding AI Product Engineer &middot; Senior AI Software Engineer &middot; Forward-Deployed Engineer
**Building Applied AI Systems, Document Intelligence, Developer Tools & Shipped Mobile Apps**

**LLM Features &middot; Document Extraction &middot; Retrieval &middot; Evals &middot; Python &middot; C#/.NET &middot; React/TypeScript**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-soumya--debnath-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/soumya-debnath-83a68a237/)
[![GitHub](https://img.shields.io/badge/GitHub-itsoumya--d-181717?style=for-the-badge&logo=github)](https://github.com/itsoumya-d)
[![Email](https://img.shields.io/badge/Email-soumyadebnath1619%40gmail.com-D14836?style=for-the-badge&logo=gmail)](mailto:soumyadebnath1619@gmail.com)

Kolkata, India &middot; Open to visa-sponsored relocation (NL &middot; DE &middot; NZ &middot; UK &middot; AU) and global remote &middot; 5+ Years Professional Delivery &middot; Coding since 2017

[![EU Blue Card](https://img.shields.io/badge/EU%20Blue%20Card-%C2%A718g%20IT%20route-003399?style=flat-square)](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card/)
[![NL HSM](https://img.shields.io/badge/NL-Highly%20Skilled%20Migrant-FF6B00?style=flat-square)](https://ind.nl/en/residence-permits/work/highly-skilled-migrant)
[![NZ AEWV](https://img.shields.io/badge/NZ-Accredited%20Employer%20Work%20Visa-000000?style=flat-square)](https://www.immigration.govt.nz/visas/accredited-employer-work-visa/)
[![UK Skilled Worker](https://img.shields.io/badge/UK-Skilled%20Worker-012169?style=flat-square)](https://www.gov.uk/skilled-worker-visa)

</div>

---

## Proof Dashboard

<div align="center">

[![llm-control-plane CI](https://github.com/itsoumya-d/llm-control-plane/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/itsoumya-d/llm-control-plane/actions/workflows/ci.yml)
[![certiflow-ai CI](https://github.com/itsoumya-d/certiflow-ai/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/itsoumya-d/certiflow-ai/actions/workflows/ci.yml)
[![edgeinfer CI](https://github.com/itsoumya-d/edgeinfer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/itsoumya-d/edgeinfer/actions/workflows/ci.yml)

[![llm-control-plane tests](https://img.shields.io/badge/llm--control--plane-50%20tests-brightgreen?style=flat-square)](https://github.com/itsoumya-d/llm-control-plane)
[![certiflow-ai tests](https://img.shields.io/badge/certiflow--ai-125%20tests-brightgreen?style=flat-square)](https://github.com/itsoumya-d/certiflow-ai)
[![edgeinfer tests](https://img.shields.io/badge/edgeinfer-74%20tests-brightgreen?style=flat-square)](https://github.com/itsoumya-d/edgeinfer)

<img width="100%" alt="GitHub profile summary" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=itsoumya-d&theme=github" />
<img width="49%" alt="Repositories per language" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=itsoumya-d&theme=github" />
<img width="49%" alt="Contribution streak" src="https://github-readme-streak-stats.herokuapp.com?user=itsoumya-d&hide_border=true&theme=github" />

</div>

---

## 📱 Shipped Consumer Products

### CTrackAI — AI Calorie & Nutrition Tracker
**Flutter · Dart · AI-Assisted Food Logging**

[App Store](https://apps.apple.com/in/app/ctrackai-free-calorie-tracker/id6758379785) · [Google Play](https://play.google.com/store/apps/details?id=com.ctrackaiai.nutrition) · [📖 Product & Engineering Overview](./case-studies/ctrackai-engineering.md)

* **Built and shipped:** A consumer nutrition app available on iOS and Android.
* **Published feature set:** Photo-based food logging, barcode scanning, macro tracking, meal planning, fasting and hydration tracking.
* **Evidence:** Store listings and release history are public. Performance, reliability and cost-reduction figures are omitted until a reproducible measurement report is available.

### Preeo — Cycle & Health Companion
**Cross-Platform Mobile · Cycle Tracking · Health Reports**

[App Store](https://apps.apple.com/in/app/preeo-cycle-period-tracker/id6760804568) · [Google Play](https://play.google.com/store/apps/details?id=com.preeo.health.companion) · [📖 Product & Data Boundary Overview](./case-studies/preeo-architecture.md)

* **Built and shipped:** A consumer cycle-tracking app available on iOS and Android.
* **Published feature set:** Cycle and symptom logging, BBT charts, health integrations and reports for sharing with a healthcare provider.
* **Scope:** An informational wellness product. Store descriptions establish the advertised features, not clinical validation or independently verified security guarantees.

---

## 🔎 Selected Proof of Work

Public source and CI checked on **30 October 2026**. “Merged” means included in the repository, not deployed to users. Open PRs are labelled Open; green CI is not a deployment claim.

* **LLM platform · llm-control-plane:** Provider-agnostic LLM gateway and evaluation control plane with ordered failover, per-tenant rate limits, cost attribution, PII redaction, SHA-256 hash-chained audit log, versioned eval datasets, deterministic scorers, Prometheus metrics and a FastAPI adapter. **50 tests, 93% coverage**, green CI on Python 3.9/3.11/3.12. [Source](https://github.com/itsoumya-d/llm-control-plane) · [Architecture](https://github.com/itsoumya-d/llm-control-plane/blob/main/docs/ARCHITECTURE.md)
* **Rust/Python spatial systems · Shado / Factory Monitor:** 13-crate Rust 2024 workspace, 434 tests, 7/7 CI jobs, typed spatial contracts, REST/WebSocket APIs, TimescaleDB, and ERP/MES integrations (OPC UA, Modbus, ONVIF). [Source](https://github.com/itsoumya-d/factory-monitor)
* **Queue reliability · FieldLens:** Merged same-runtime serialization, persisted retries and shared create/update/delete dispatch. The [case study](./case-studies/fieldlens-offline-engine.md) links source, regression evidence and remaining delivery limits. Browser recording is a separate draft; a working web app is not yet demonstrated.
* **Reviewable developer tooling · Motion MCP:** A [runnable, credential-free patch walkthrough](https://github.com/itsoumya-d/motion-mcp/blob/9f1787443c959b39866225eecd40d1fe052675d2/examples/patch-review/README.md) demonstrates import inspection, text-anchor insertion, repeatability and guarded no-ops. [Merged PR #2](https://github.com/itsoumya-d/motion-mcp/pull/2) · [Node 22/24 CI](https://github.com/itsoumya-d/motion-mcp/actions/runs/37775446846). Hand-written fixtures; no live AI or semantic code-review claim.
* **Measurement integrity · HostShift:** [Merged PR #2](https://github.com/itsoumya-d/hostshift/pull/2) prevents conflicting artifact overwrites and requires the task's requested contact message. [Python 3.11–3.14 CI](https://github.com/itsoumya-d/hostshift/actions/runs/37782677973) passed at `deee566`. This validates harness behavior, not live-model or native-device benchmark results.
* **Cross-platform tooling · Mobile-Native Design System:** The [token-parity fixture](https://github.com/itsoumya-d/mobile-native-design-system/blob/7b2bb97ebc968e9e52b4dce85b1743f1df658d27/fixtures/token-parity/README.md) detects edited output even after its stored hash is refreshed. [Draft PR #4](https://github.com/itsoumya-d/mobile-native-design-system/pull/4) has passing [core](https://github.com/itsoumya-d/mobile-native-design-system/actions/runs/37786316900), [Android](https://github.com/itsoumya-d/mobile-native-design-system/actions/runs/37786316947) and [Apple](https://github.com/itsoumya-d/mobile-native-design-system/actions/runs/37786317099) checks at `7b2bb97`. Compiler/reference-app fixtures, not physical-device certification.
* **Full-stack maintenance · AutoPilot FDE:** Merged [API error-contract/CI repairs](https://github.com/itsoumya-d/autopilot-fde/pull/2) and a [Next.js dependency security patch](https://github.com/itsoumya-d/autopilot-fde/pull/3). [Backend Python matrix and frontend CI](https://github.com/itsoumya-d/autopilot-fde/actions/runs/37775763497) passed at `45cd4cd`. The workflow-discovery product remains a prototype; no live deployment or comprehensive security audit is claimed.
* **Document extraction evaluation · AutoPilot FDE:** Open [PR #13](https://github.com/itsoumya-d/autopilot-fde/pull/13) adds a provider-agnostic eval harness for schema validity, field accuracy, exact-match rate, p50/p95 latency, and cost per call. [Backend 3.12–3.14 + frontend CI](https://github.com/itsoumya-d/autopilot-fde/actions/runs/40786952085) passed at `bb3f324`. The default fixture proves the harness, not a live model.
* **Media feed ingestion · AutoPilot FDE:** Open [PR #14](https://github.com/itsoumya-d/autopilot-fde/pull/14) adds an RSS 2.0/Atom parser with deduplication, since filtering, and UTC normalization. [Backend 3.12–3.14, frontend and runtime CI](https://github.com/itsoumya-d/autopilot-fde/actions/runs/40793732144) passed at `586d3fd`; 15 tests and 100% module coverage.
* **Production .NET integration · Fuel Integration Hub:** Open [PR #3](https://github.com/itsoumya-d/factory-monitor/pull/3) adds a .NET 10 / ASP.NET Core service with 31 tests, HMAC webhooks, idempotency, transactional outbox, reconciliation, and a signed smoke harness. [All 18 checks](https://github.com/itsoumya-d/factory-monitor/pull/3/checks) passed at `bf67c22`; not merged or deployed.

---

## 🤖 Agent Infrastructure & Applied AI Projects

These repositories cover developer tools, research and prototypes. Their linked documentation describes setup and project-specific limitations; they should not be read as evidence of customer deployments.

### 1. [AutoPilot FDE 2.0](https://github.com/itsoumya-d/autopilot-fde) — Workflow Discovery & Agent Prototype
*Python · FastAPI · Next.js · MCP*

* Explores communication ingestion, process graphs, automation scoring and workflow generation.
* Includes local evaluation and simulation tooling, structured invoice extraction with deterministic validation, and a provider-agnostic document-extraction eval harness ([PR #13](https://github.com/itsoumya-d/autopilot-fde/pull/13)). Enterprise deployment, customer adoption and multi-department production performance are not established by the portfolio.
* Agent-first delivery: Claude Code/Codex used with AGENTS.md, test-first prompts and review checkpoints; the eval harness measures schema validity, field accuracy, p50/p95 latency and cost per call.

### 2. [Motion MCP](https://github.com/itsoumya-d/motion-mcp) — Codebase-Aware Motion Tooling
*TypeScript · Model Context Protocol · SceneDoc*

* Scans application structure, represents motion in SceneDoc and stages generated changes for review.
* Explores framework-native motion generation and a skeletal-animation bridge. Test coverage and target-specific support are documented in the repository; support for a target does not imply every generated interaction has been runtime-validated.

### 3. [HEROS](https://github.com/itsoumya-d/HEROS) — Agent-Native Infrastructure & Safety Primitives
*Zero-lang Primitives · Node.js / ESM SDK · MCP-Native Contracts*

* Provides structured agent actions, schema validation, machine-readable errors and auditable receipts.
* Includes the `@heros/agentic` web SDK, `forge` migration-risk tooling and `ledger` accounting-receipt primitives. These controls reduce execution ambiguity; they are not a guarantee against all agent errors.

### 4. [CertiFlow AI](https://github.com/itsoumya-d/certiflow-ai) — GRC & Agent Telemetry Simulator *(Prototype)*
*Next.js · TypeScript · Server-Sent Events*

* Demonstrates compliance-agent workflows and live telemetry dashboards.
* Uses simulated cloud telemetry and an in-memory audit store. It does not establish live compliance certification or enterprise audit outcomes.

### 5. [HostShift](https://github.com/itsoumya-d/hostshift) — Cross-Platform UI Portability Research
*Python · UI Specifications · Renderers · Evaluation Harness*

* Investigates whether generated interfaces preserve task behavior across Web, SwiftUI, Compose and Textual hosts.
* Separates offline/synthetic pipeline checks from device-backed experiments. See the repository's status section before interpreting benchmark results.

### 6. [Mobile-Native Design System](https://github.com/itsoumya-d/mobile-native-design-system) — Codebase-Aware Codex Plugin
*Python · Flutter · React Native · SwiftUI · Jetpack Compose*

* Organizes codebase analysis, screen planning, design tokens and reviewable native implementation workflows.
* **Mobile queue reliability:** [FieldLens Queue Repair & Validation](./case-studies/fieldlens-offline-engine.md), covering merged concurrent-write/retry fixes, deterministic regression tests and the remaining runtime boundaries.

---

## 🧪 Browser-Native Infrastructure Suite (Edge Prototypes)
*TypeScript · Go · WebRTC · WASM · WebGPU · WebCrypto · CRDTs*

An experimental suite exploring client-side P2P systems and distributed edge execution:

* **Seeded testing:** [SyncForge's property and regression tests](https://github.com/itsoumya-d/syncforge/blob/b08435c22b35fffebb1afa99b3a697e92e481cde/tests/crdt-properties.test.mjs) exercise merge laws and replica delivery scenarios. This is bounded test coverage, not proof of convergence under every network or failure condition.
* **Deployment constraints:** Browser capabilities, signaling, NAT/TURN relays and local resource limits need project-specific evaluation.
* **Projects:** [AllRTC](https://github.com/itsoumya-d/allrtc) · [GhostSearch](https://github.com/itsoumya-d/ghostsearch) · [PeerVault](https://github.com/itsoumya-d/peervault) · [SyncForge](https://github.com/itsoumya-d/syncforge) · [PulseNet](https://github.com/itsoumya-d/pulsenet) · [MeshAuth](https://github.com/itsoumya-d/meshauth) · [EdgeInfer](https://github.com/itsoumya-d/edgeinfer) · [SwarmCompute](https://github.com/itsoumya-d/swarmcompute) · [SyncPlay](https://github.com/itsoumya-d/syncplay) · [ZeroQ](https://github.com/itsoumya-d/zeroq)

---

## 🏆 Featured Tools & Hackathon Prototypes

* **[VulnHunter](https://github.com/itsoumya-d/vulnhunter):** A source-analysis security scanner prototype with vulnerability reports and suggested remediation.
* **[CyberMentor](https://github.com/itsoumya-d/cybermentor):** An interactive security-learning prototype with AI-assisted hints and vulnerability walkthroughs.

---

## 🛠️ Technical Stack

| Category | Stack & Tooling |
|:--|:--|
| **Applied AI & Agents** | LangGraph, Model Context Protocol (MCP), Gemini, Claude, OpenAI, Tool Calling, Structured Outputs, Document Extraction, Retrieval, Evals |
| **Full-Stack & Real-Time** | TypeScript, Next.js, React, Python (FastAPI), Node.js, REST APIs, Server-Sent Events, WebSockets, PostgreSQL, Supabase, Redis |
| **Mobile Engineering** | Flutter, Dart, React Native, Expo, HealthKit, Health Connect, App Store Connect, Play Console |
| **.NET & Enterprise Integration** | C#, .NET 10, ASP.NET Core Minimal APIs, EF Core 10, SQL Server/T-SQL, SQLite, REST APIs, webhooks, HMAC, idempotency, transactional outbox, xUnit |
| **Development & Delivery** | Docker, GitHub Actions CI/CD, Azure Container Apps, Bicep, Linux, Git, Testing, Threat Modeling |

---

## 📬 Connect

* **Email:** [soumyadebnath1619@gmail.com](mailto:soumyadebnath1619@gmail.com)
* **LinkedIn:** [linkedin.com/in/soumya-debnath-83a68a237](https://www.linkedin.com/in/soumya-debnath-83a68a237/)
* **GitHub:** [github.com/itsoumya-d](https://github.com/itsoumya-d)

### Verified credentials

[![Anthropic: Building with the Claude API](https://img.shields.io/badge/Anthropic-Building%20with%20the%20Claude%20API-CC785C?style=flat-square)](https://academy.claude.com/badges/f1de3ec2-3d44-48a9-a1fe-3d05f9f1122a)
[![Anthropic: MCP Advanced](https://img.shields.io/badge/Anthropic-MCP%20Advanced-CC785C?style=flat-square)](https://academy.claude.com/badges/2cc5045b-85c1-43cd-aeb8-e0ea7f3dac59)
[![HackerRank SQL](https://img.shields.io/badge/HackerRank-SQL%20Intermediate-00EA64?style=flat-square&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/certificates/c5a80e6adda0)

* **Anthropic Building with the Claude API** — [verify](https://academy.claude.com/badges/f1de3ec2-3d44-48a9-a1fe-3d05f9f1122a) — credential `f1de3ec2-3d44-48a9-a1fe-3d05f9f1122a`
* **HackerRank SQL (Intermediate)** — [verify](https://www.hackerrank.com/certificates/c5a80e6adda0) — credential `c5a80e6adda0`
* **Anthropic Claude Code in Action** — [verify](https://academy.claude.com/badges/fd1a399f-5fe9-4635-977c-440cab5eb62c) — credential `fd1a399f-5fe9-4635-977c-440cab5eb62c`
* **Anthropic Model Context Protocol: Advanced Topics** — [verify](https://academy.claude.com/badges/2cc5045b-85c1-43cd-aeb8-e0ea7f3dac59) — credential `2cc5045b-85c1-43cd-aeb8-e0ea7f3dac59`
* **Anthropic Teaching AI Fluency** — [verify](https://academy.claude.com/badges/236d54cb-6398-4302-8726-f037c92a3e51) — credential `236d54cb-6398-4302-8726-f037c92a3e51`
