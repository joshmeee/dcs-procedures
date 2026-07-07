import { z } from "zod";

export const verificationSchema = z.enum([
  "draft",
  "needs-source",
  "source-located",
  "paraphrased",
  "source-checked",
  "sim-tested",
  "retired",
]);

export const lineageSchema = z.enum(["original-authoring", "paraphrase", "short-quote", "derived-summary"]);

export const sourceKindSchema = z.enum([
  "official-manual",
  "official-forum",
  "community-guide",
  "community-kneeboard",
  "messageboard",
  "reddit",
  "youtube",
  "personal-notes",
]);

export const reliabilitySchema = z.enum(["primary", "secondary", "cross-check", "unverified"]);

export const sourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  kind: sourceKindSchema,
  reliability: reliabilitySchema,
  access: z.enum(["owned", "public-web", "restricted", "unknown"]).default("unknown"),
  url: z.string().url().optional(),
  localPathHint: z.string().optional(),
  author: z.string().optional(),
  publisher: z.string().optional(),
  documentVersion: z.string().optional(),
  retrieved: z.string(),
  licenseNote: z.string(),
  usage: z.string(),
});

export const citationSchema = z.object({
  sourceId: z.string(),
  locator: z.string(),
  note: z.string().optional(),
});

export const reviewRecordSchema = z.object({
  reviewer: z.string(),
  reviewedAt: z.string(),
  status: verificationSchema,
  notes: z.string(),
  comparedAgainst: z.array(z.string()).default([]),
  simVersion: z.string().optional(),
});

const branchSchema = z.object({
  label: z.string(),
  next: z.string().optional(),
  citations: z.array(citationSchema).default([]),
  lineage: lineageSchema.default("original-authoring"),
  verification: verificationSchema.default("draft"),
});

export const procedureStepSchema = z.object({
  id: z.string(),
  text: z.string(),
  kind: z.enum(["action", "verify", "decision"]).default("action"),
  lineage: lineageSchema.default("original-authoring"),
  verification: verificationSchema.default("draft"),
  citations: z.array(citationSchema).default([]),
  confidence: z.enum(["low", "medium", "high"]).default("low"),
  reviewerNotes: z.string().optional(),
  reviewHistory: z.array(reviewRecordSchema).default([]),
  branches: z.array(branchSchema).optional(),
});

export const procedureNoteSchema = z.object({
  level: z.enum(["warning", "caution", "note"]),
  text: z.string(),
  lineage: lineageSchema.default("original-authoring"),
  verification: verificationSchema.default("draft"),
  citations: z.array(citationSchema).default([]),
});

export const flashcardSchema = z.object({
  front: z.string(),
  back: z.string(),
  lineage: lineageSchema.default("original-authoring"),
  verification: verificationSchema.default("draft"),
  citations: z.array(citationSchema).default([]),
});

export const procedureSchema = z.object({
  id: z.string(),
  module: z.string(),
  title: z.string(),
  category: z.string(),
  severity: z.enum(["critical", "urgent", "normal"]),
  summary: z.string(),
  sourceRef: z.string(),
  citations: z.array(citationSchema).default([]),
  verification: verificationSchema,
  tags: z.array(z.string()),
  steps: z.array(procedureStepSchema),
  notes: z.array(procedureNoteSchema),
  flashcards: z.array(flashcardSchema),
});

export const moduleSchema = z.object({
  id: z.string(),
  name: z.string(),
  shortName: z.string(),
  sources: z.array(sourceSchema).default([]),
  procedures: z.array(procedureSchema),
});

export type Procedure = z.infer<typeof procedureSchema>;
export type DcsModule = z.infer<typeof moduleSchema>;
export type DcsModuleInput = z.input<typeof moduleSchema>;
