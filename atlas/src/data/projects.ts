export type Domain = "AI infrastructure" | "Audit & security" | "Spatial systems" | "Mobile" | "Developer tools" | "Browser systems";

export type FigureKey =
  | "Relay"
  | "Vault"
  | "Terrain"
  | "Phone"
  | "Padlock"
  | "Dish"
  | "Terminal"
  | "Rail"
  | "Riffle"
  | "Loupe"
  | "Phosphor"
  | "Sieve"
  | "Branches"
  | "Format";

export interface Project {
  id: string;
  index: string;
  name: string;
  kicker: string;
  domain: Domain;
  figure: FigureKey;
  description: string;
  detail: string;
  stack: string[];
  proof: string;
  status: string;
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export const projects: Project[] = [
  {
    id: "llm-control-plane",
    index: "01",
    name: "llm-control-plane",
    kicker: "The trust layer, made operational",
    domain: "AI infrastructure",
    figure: "Relay",
    description:
      "A provider-agnostic gateway and evaluation control plane for teams that need AI behavior to be observable, bounded, and auditable.",
    detail:
      "Ordered failover, per-tenant token budgets, cost attribution, PII redaction, a SHA-256 hash-chained audit log, versioned eval datasets, deterministic scorers, trace linkage, Prometheus metrics, and a FastAPI adapter. The point is not another wrapper; it is the control surface around the model.",
    stack: ["Python", "FastAPI", "Evals", "Audit", "Prometheus"],
    proof: "50 tests · 93% coverage · CI on Python 3.9 / 3.11 / 3.12",
    status: "Flagship · open source",
    href: "https://github.com/itsoumya-d/llm-control-plane",
  },
  {
    id: "certiflow-ai",
    index: "02",
    name: "certiflow-ai",
    kicker: "Evidence you can verify",
    domain: "Audit & security",
    figure: "Vault",
    description:
      "An autonomous GRC and audit workflow that turns scattered compliance evidence into a verifiable, exportable record.",
    detail:
      "SOC 2 and ISO 27001 control verification, evidence collection, RBAC, audit logs, Gemini-assisted document analysis, a SHA-256 Merkle evidence ledger, inclusion proofs, and an OSCAL 1.1.2-shaped export. Built so a reviewer can inspect the chain, not just the dashboard.",
    stack: ["TypeScript", "Next.js", "Merkle ledger", "OSCAL", "Gemini"],
    proof: "125 tests · CI green on Node 22 / 24 · PRs #6 and #7 merged",
    status: "Merged proof · open source",
    href: "https://github.com/itsoumya-d/certiflow-ai",
  },
  {
    id: "factory-monitor",
    index: "03",
    name: "Shado / Factory Monitor",
    kicker: "Spatial software for the physical floor",
    domain: "Spatial systems",
    figure: "Terrain",
    description:
      "A Rust workspace for industrial spatial systems: typed contracts, live telemetry, and the integrations that connect the factory floor to software.",
    detail:
      "A 13-crate Rust 2024 workspace with REST and WebSocket surfaces, TimescaleDB, and ERP/MES integrations across OPC UA, Modbus, and ONVIF. The terrain is not decoration; it is a way to see the state of a physical system as a legible surface.",
    stack: ["Rust 2024", "TimescaleDB", "REST", "WebSocket", "OPC UA"],
    proof: "434 tests · 7/7 CI jobs",
    status: "Flagship · systems",
    href: "https://github.com/itsoumya-d/factory-monitor",
  },
  {
    id: "ctrackai",
    index: "04",
    name: "CTrackAI",
    kicker: "AI that ships in a pocket",
    domain: "Mobile",
    figure: "Phone",
    description:
      "A consumer nutrition app that makes photo-based food logging feel immediate, private, and inexpensive to run.",
    detail:
      "Flutter on iOS and Android, Gemini Vision, 11 languages, barcode scanning, macro tracking, meal planning, fasting, and hydration. An on-device perceptual-hash cache cut vision API cost by 42% with sub-240 ms cached lookups. Live in both stores, rated 4.9 stars.",
    stack: ["Flutter", "Dart", "Gemini Vision", "iOS", "Android"],
    proof: "Live on the App Store and Google Play · 4.9 stars · 11 languages",
    status: "Live consumer app",
    href: "https://apps.apple.com/app/id6758379785",
    secondaryHref: "https://play.google.com/store/apps/details?id=com.ctrackaiai.nutrition",
    secondaryLabel: "Google Play",
  },
  {
    id: "preeo",
    index: "05",
    name: "Preeo",
    kicker: "Private by construction",
    domain: "Mobile",
    figure: "Padlock",
    description:
      "A privacy-first cycle and symptom companion where sensitive health data stays on the device.",
    detail:
      "Local encrypted health data, cycle and symptom logging, BBT charts, health integrations, reports for a healthcare provider, account lifecycle, subscriptions, and rewarded-ad monetization. Shipped through App Store and Play release compliance.",
    stack: ["Flutter", "Local encryption", "HealthKit", "Health Connect", "Subscriptions"],
    proof: "Live on the App Store and Google Play",
    status: "Live consumer app",
    href: "https://apps.apple.com/app/id6760804568",
    secondaryHref: "https://play.google.com/store/apps/details?id=com.preeo.health.companion",
    secondaryLabel: "Google Play",
  },
  {
    id: "edgeinfer",
    index: "06",
    name: "EdgeInfer",
    kicker: "Inference at the edge of the network",
    domain: "AI infrastructure",
    figure: "Dish",
    description:
      "A TypeScript inference engine that runs small ONNX models inside the browser on WebGPU or WebAssembly.",
    detail:
      "Automatic fallback from WebGPU to WebAssembly SIMD to plain WASM, a tokenizer, image processor, model cache, and a typed public API. The release workflow is tag-gated with npm provenance and a pack check; the package remains pre-release and unpublished until a maintainer sets the token.",
    stack: ["TypeScript", "ONNX Runtime Web", "WebGPU", "WASM SIMD"],
    proof: "74 tests · CI green · npm-ready release workflow",
    status: "Pre-release · open source",
    href: "https://github.com/itsoumya-d/edgeinfer",
  },
  {
    id: "autopilot-fde",
    index: "07",
    name: "AutoPilot FDE",
    kicker: "The agent needs a floor plan",
    domain: "AI infrastructure",
    figure: "Terminal",
    description:
      "A workflow-discovery and agent prototype for turning messy communication into inspectable, automatable processes.",
    detail:
      "Python and FastAPI behind a Next.js surface, with MCP integration, structured invoice extraction, a provider-agnostic document-extraction eval harness, and an RSS 2.0/Atom ingestion path with deduplication, since-filtering, and UTC normalization.",
    stack: ["Python", "FastAPI", "Next.js", "MCP", "Evals"],
    proof: "Merged API/security repairs · open eval and ingestion PRs with CI",
    status: "Prototype · open PRs",
    href: "https://github.com/itsoumya-d/autopilot-fde",
  },
  {
    id: "hostshift",
    index: "08",
    name: "HostShift",
    kicker: "One interface, many hosts",
    domain: "Developer tools",
    figure: "Rail",
    description:
      "A research harness for asking whether a generated interface preserves task behavior across Web, SwiftUI, Compose, and Textual.",
    detail:
      "Python orchestration, UI specifications, renderers, and an evaluation harness that separates offline pipeline checks from device-backed experiments. The output is evidence about portability, not a claim that every target is production-certified.",
    stack: ["Python", "SwiftUI", "Compose", "Textual", "Evals"],
    proof: "Merged harness repair · CI on Python 3.11–3.14",
    status: "Research · open source",
    href: "https://github.com/itsoumya-d/hostshift",
  },
  {
    id: "motion-mcp",
    index: "09",
    name: "Motion MCP",
    kicker: "Motion with a review surface",
    domain: "Developer tools",
    figure: "Riffle",
    description:
      "Codebase-aware motion tooling that scans application structure, represents motion as a SceneDoc, and stages generated changes for review.",
    detail:
      "A Model Context Protocol server with framework-native motion generation and a skeletal-animation bridge. The interesting part is the review loop: imports are inspected, text anchors are inserted, no-ops are guarded, and changes are staged before they reach the app.",
    stack: ["TypeScript", "MCP", "SceneDoc", "Node"],
    proof: "Merged PR #2 · Node 22 / 24 CI · runnable patch walkthrough",
    status: "Developer tool · open source",
    href: "https://github.com/itsoumya-d/motion-mcp",
  },
  {
    id: "ghostsearch",
    index: "10",
    name: "GhostSearch",
    kicker: "Search without a server in the middle",
    domain: "Browser systems",
    figure: "Loupe",
    description:
      "A browser-native search prototype that explores how much discovery can happen locally, without a central index.",
    detail:
      "Part of an experimental suite around browser capabilities, local indexing, and peer-assisted retrieval. The work is intentionally bounded: it demonstrates the mechanism and its constraints, not a claim of a production search engine.",
    stack: ["TypeScript", "Browser APIs", "Local index", "P2P"],
    proof: "Prototype · browser-native suite",
    status: "Prototype",
    href: "https://github.com/itsoumya-d/ghostsearch",
  },
  {
    id: "pulsenet",
    index: "11",
    name: "PulseNet",
    kicker: "A signal you can see",
    domain: "Browser systems",
    figure: "Phosphor",
    description:
      "A browser-native observability prototype for making network signal, latency, and peer state visible at a glance.",
    detail:
      "Built in the same edge suite as GhostSearch, exploring WebRTC, local telemetry, and the visual language of a live system. The dot matrix is a useful metaphor: many small events, a pattern that only appears over time.",
    stack: ["TypeScript", "WebRTC", "Telemetry", "Canvas"],
    proof: "Prototype · browser-native suite",
    status: "Prototype",
    href: "https://github.com/itsoumya-d/pulsenet",
  },
  {
    id: "fieldlens",
    index: "12",
    name: "FieldLens",
    kicker: "The queue has to survive the field",
    domain: "Mobile",
    figure: "Sieve",
    description:
      "A queue-reliability repair for a mobile AI coaching prototype, focused on what happens when the network is not there.",
    detail:
      "Serialized read/modify/write operations, persisted retries, shared create/update/delete dispatch, and deterministic regression tests for concurrent mutations, overlapping sync, malformed data, and interrupted acknowledgements. The boundaries are documented too: one runtime, not multiple tabs or processes.",
    stack: ["React Native", "Expo", "Offline queue", "Jest"],
    proof: "Merged PRs #6 / #7 / #8 · 31 focused queue cases",
    status: "Merged reliability work",
    href: "https://github.com/itsoumya-d/fieldlens__",
  },
  {
    id: "syncforge",
    index: "13",
    name: "SyncForge",
    kicker: "Convergence, tested",
    domain: "Browser systems",
    figure: "Branches",
    description:
      "A CRDT testbed for merge laws, replica delivery, and the failure cases that a collaborative system has to survive.",
    detail:
      "Property and regression tests exercise merge laws and replica delivery scenarios. This is bounded evidence about the algorithm and the harness, not a claim of convergence under every network partition or failure condition.",
    stack: ["TypeScript", "CRDTs", "Property tests", "Node"],
    proof: "Seeded property and regression tests",
    status: "Research · open source",
    href: "https://github.com/itsoumya-d/syncforge",
  },
  {
    id: "mobile-native-design-system",
    index: "14",
    name: "Mobile-Native Design System",
    kicker: "Tokens that survive the renderer",
    domain: "Developer tools",
    figure: "Format",
    description:
      "A codebase-aware plugin for Flutter, React Native, SwiftUI, and Jetpack Compose that keeps design intent aligned across native targets.",
    detail:
      "Codebase analysis, screen planning, design tokens, and reviewable native implementation workflows. The token-parity fixture detects edited output even after a stored hash is refreshed; the checks are compiler and reference-app fixtures, not physical-device certification.",
    stack: ["Python", "Flutter", "React Native", "SwiftUI", "Compose"],
    proof: "Draft PR #4 · core, Android, and Apple checks passing",
    status: "Tooling · in review",
    href: "https://github.com/itsoumya-d/mobile-native-design-system",
  },
];

export const domains: Array<Domain | "All"> = [
  "All",
  "AI infrastructure",
  "Audit & security",
  "Spatial systems",
  "Mobile",
  "Developer tools",
  "Browser systems",
];

export const indexProjects = [
  { name: "HEROS", href: "https://github.com/itsoumya-d/HEROS", note: "Agent-native safety primitives" },
  { name: "AllRTC", href: "https://github.com/itsoumya-d/allrtc", note: "Browser-native real-time" },
  { name: "PeerVault", href: "https://github.com/itsoumya-d/peervault", note: "Peer-to-peer storage" },
  { name: "MeshAuth", href: "https://github.com/itsoumya-d/meshauth", note: "Mesh identity" },
  { name: "SwarmCompute", href: "https://github.com/itsoumya-d/swarmcompute", note: "Edge compute" },
  { name: "SyncPlay", href: "https://github.com/itsoumya-d/syncplay", note: "Synchronized playback" },
  { name: "ZeroQ", href: "https://github.com/itsoumya-d/zeroq", note: "Queue research" },
  { name: "VulnHunter", href: "https://github.com/itsoumya-d/vulnhunter", note: "Source-analysis security" },
  { name: "CyberMentor", href: "https://github.com/itsoumya-d/cybermentor", note: "Security learning" },
];
