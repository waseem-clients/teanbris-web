export const company = {
  name: "Teanbris Studio",
  tagline: "Data Operations. Governance. Delivery.",
  description: "Teanbris Studio connects vendors, manages structured collection workflows, and delivers quality-checked voice, image, text, and multimodal datasets for client projects.",
  email: "official@teanbrisstudio.in",
  phone: "+91-8882396834",
  location: "Delhi, India",
  coverage: "Serving clients globally",
  website: "https://teanbrisstudio.in",
  linkedin: "https://www.linkedin.com/in/arfat-ansari-1536753a4/",
  modalities: ["Voice", "Image", "Video", "Text", "Multimodal"],
  contactPromises: ["Initial response within 24 hours", "SOP-driven execution and QA checkpoints", "Flexible NDA and scoped pilot onboarding"],
} as const;

// Transcribed from the public company website on 2026-11-01.
export const services = [
  { title: "Data Annotation & Labeling", description: "Schema-led labeling for image, video, and text assets with reviewer calibration and audit tracking." },
  { title: "Image, Video & Text Data Processing", description: "Multimodal processing and normalization with structured output formatting for downstream ML pipelines." },
  { title: "AI Training Data Preparation", description: "Dataset cleaning, balancing, and model-ready packaging with transparent handoff documentation." },
  { title: "Data Collection & Categorization", description: "Targeted collection plans and taxonomy-based organization to meet coverage and learning goals." },
  { title: "Quality Assurance & Task Management", description: "Layered QA checkpoints, defect control, and managed throughput for enterprise timelines and SLAs." },
] as const;

export const supportingCapabilities = [
  { title: "Video Communication Support", items: ["Video Post-Production", "Channel Distribution Packages", "Executive Briefing & Motion Assets"] },
  { title: "Software & Data Infrastructure", items: ["Operational Application Engineering", "Database Architecture", "Software QA & Testing"] },
  { title: "Program Governance", items: ["Execution Governance", "Workflow Optimization", "Resource Planning", "Risk Control"] },
] as const;

export const deliveryProcess = [
  { title: "Intake & Scope Control", description: "Define objectives, volume targets, taxonomy boundaries, and delivery constraints." },
  { title: "SOP & Workflow Design", description: "Document SOPs, reviewer hierarchy, escalation rules, and pilot validation criteria." },
  { title: "Production Execution", description: "Run managed batches with throughput monitoring, controlled assignments, and status reporting." },
  { title: "Multi-Layer Validation", description: "Review outputs through reviewer tiers, defect checks, and acceptance gates." },
  { title: "Delivery & Handover", description: "Deliver validated outputs with traceable documentation and iteration support." },
] as const;
