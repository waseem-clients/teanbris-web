// Adapted from Teanbris's public homepage, AI Data Services, About,
// Process and Contact pages; reviewed 2026-11-02.
export const landingHero = {
  description: "Teanbris Studio connects vendors, manages structured collection workflows, and delivers quality-checked voice, image, text and multimodal datasets for client projects.",
  action: "Request Delivery Plan",
} as const;

export const landingAdvantages = ["SOP-driven execution", "Governance & accountability", "Throughput control", "Multi-layer validation"] as const;

export const landingCapabilities = [
  { title: "Voice", description: "Collection & Review", color: "#9ec5ff", icon: "voice" },
  { title: "Image", description: "Annotation & Labeling", color: "#c8d4e5", icon: "image" },
  { title: "Text", description: "Processing & Preparation", color: "#abc8f4", icon: "text" },
  { title: "Multimodal", description: "Validated Data Delivery", color: "#eef6ff", icon: "multimodal" },
] as const;

export const landingExpertise = [
  { title: "Collection & Categorization", image: "collection.webp", description: "Targeted collection plans and taxonomy-based organization aligned to your data coverage and learning goals.", includes: ["Collection planning", "Taxonomy-based organization", "Coverage requirements", "Controlled assignments"] },
  { title: "Annotation & Labeling", image: "annotation.webp", description: "Schema-led labeling for image, video and text assets, supported by reviewer calibration and audit tracking.", includes: ["Image & video labeling", "Text annotation", "Reviewer calibration", "Audit tracking"] },
  { title: "Processing & Training Data", image: "preparation.webp", description: "Data processing, normalization, cleaning and balancing with structured output formats and model-ready packaging.", includes: ["Multimodal processing", "Cleaning & balancing", "Output formatting", "Handoff documentation"] },
  { title: "QA & Task Management", image: "quality.webp", description: "Layered QA checkpoints, defect control and managed throughput aligned to enterprise timelines and SLAs.", includes: ["Multi-layer validation", "Defect monitoring", "Acceptance gates", "Throughput reporting"] },
] as const;

export const landingUseCases = [
  { tag: "Voice collection & review", title: "Structured voice datasets", description: "Voice collection, annotation and review through documented SOPs and quality checkpoints.", kind: "voice" },
  { tag: "Image & video data", title: "Image & video labeling", description: "Schema-led labeling, reviewer calibration and audit tracking for image and video assets.", kind: "vision" },
  { tag: "Text & multimodal data", title: "Training data preparation", description: "Dataset cleaning, balancing and structured output formatting for downstream ML pipelines.", kind: "text" },
] as const;

// Four-stage delivery pipeline published on /ai-data-services.
export const landingProcess = [
  { title: "Intake & Scope Control", description: "Align data objectives, volume forecasts, quality thresholds and delivery formats before production starts.", image: "scope.jpg", items: ["Data objectives & volumes", "Quality thresholds", "Delivery formats"], phase: "SCOPE ALIGNMENT" },
  { title: "SOP & Workflow Design", description: "Configure task instructions, annotation schemas, reviewer layers and operational tracking.", image: "production.jpg", items: ["Task instructions & schemas", "Reviewer hierarchy", "Pilot validation criteria"], phase: "DOCUMENTED EXECUTION" },
  { title: "Production Execution", description: "Run managed batches with multi-stage QA checks, defect monitoring and regular progress reporting.", image: "validation.jpg", items: ["Controlled assignments", "Defect & throughput monitoring", "Stakeholder progress reports"], phase: "CONTROLLED THROUGHPUT" },
  { title: "Validation & Delivery", description: "Deliver validated datasets with QA logs, traceable documentation and support for iteration cycles.", image: "delivery.jpg", items: ["Acceptance-based release", "QA logs & audit trail", "Handover & iteration support"], phase: "VALIDATED HANDOVER" },
] as const;
