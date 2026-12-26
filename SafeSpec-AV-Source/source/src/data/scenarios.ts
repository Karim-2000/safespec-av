import scenario1 from "@/assets/scenarios/scenario-1-symbolic.png";
import scenario2 from "@/assets/scenarios/scenario-2-background.png";
import scenario3 from "@/assets/scenarios/scenario-3-focus.png";
import scenario4 from "@/assets/scenarios/scenario-4-scope.png";
import scenario5 from "@/assets/scenarios/scenario-5-inconsistency.png";
import scenario6 from "@/assets/scenarios/scenario-6-incompleteness.png";

export type DefectType =
  | "symbolic_ambiguity"
  | "background_ambiguity"
  | "focus_ambiguity"
  | "scope_ambiguity"
  | "local_inconsistency"
  | "spatial_incompleteness";

export type Severity = "low" | "medium" | "high" | "critical";

export type ModelId = "gpt-4" | "gemini" | "claude";

export interface DefectDefinition {
  id: DefectType;
  name: string;
  shortName: string;
  description: string;
  example: string;
}

export const DEFECT_DEFINITIONS: Record<DefectType, DefectDefinition> = {
  symbolic_ambiguity: {
    id: "symbolic_ambiguity",
    name: "Symbolic Ambiguity",
    shortName: "Symbolic",
    description:
      "Misinterpretation of signs, symbols, colours or shapes. Visual elements that the model could read as carrying meaning when they are arbitrary.",
    example:
      "Vehicle colour or pedestrian clothing being interpreted as having significance to the scenario.",
  },
  background_ambiguity: {
    id: "background_ambiguity",
    name: "Background / Familiarity Ambiguity",
    shortName: "Background",
    description:
      "Cultural, regional or professional context that may be misread by reviewers from a different background.",
    example:
      "UAE-specific signage, right-hand-drive vs left-hand-drive conventions, or domain jargon.",
  },
  focus_ambiguity: {
    id: "focus_ambiguity",
    name: "Focus Ambiguity",
    shortName: "Focus",
    description:
      "Key focus area of the image is unclear or interpreted differently. Multiple elements compete for attention.",
    example:
      "Cluttered intersection where it is unclear which vehicle the requirement refers to.",
  },
  scope_ambiguity: {
    id: "scope_ambiguity",
    name: "Scope Ambiguity",
    shortName: "Scope",
    description:
      "Unclear purpose or scope of the image inside the requirements document. No caption, label, or anchoring text.",
    example:
      "An empty road photograph with no indication of which behaviour or rule is being specified.",
  },
  local_inconsistency: {
    id: "local_inconsistency",
    name: "Local Inconsistency",
    shortName: "Inconsistency",
    description:
      "Contradicting elements inside the same image. Often arises in side-by-side comparisons or annotated diagrams.",
    example:
      "A 'right vs wrong' diagram where the two panels imply contradictory rules without context.",
  },
  spatial_incompleteness: {
    id: "spatial_incompleteness",
    name: "Spatial Incompleteness",
    shortName: "Incompleteness",
    description:
      "Critical context is cropped, occluded or missing from the frame, preventing safe interpretation of the scenario.",
    example:
      "An overtaking POV where the road ahead is not visible — a safety-critical omission.",
  },
};

export const DEFECT_ORDER: DefectType[] = [
  "symbolic_ambiguity",
  "background_ambiguity",
  "focus_ambiguity",
  "scope_ambiguity",
  "local_inconsistency",
  "spatial_incompleteness",
];

export interface ModelDefinition {
  id: ModelId;
  name: string;
  vendor: string;
  tagline: string;
  /** F1-score from research, used in model badge */
  f1: number;
  /** Correctness score from research */
  correctness: number;
  notes: string;
}

export const MODELS: Record<ModelId, ModelDefinition> = {
  "gpt-4": {
    id: "gpt-4",
    name: "GPT-4 (fine-tuned)",
    vendor: "OpenAI",
    tagline: "Best overall correctness",
    f1: 0.58,
    correctness: 0.71,
    notes:
      "Best explanatory capability across defect types. Slight tendency to over-flag spatial issues.",
  },
  gemini: {
    id: "gemini",
    name: "Gemini (fine-tuned)",
    vendor: "Google",
    tagline: "Strongest AV-context reasoning",
    f1: 0.68,
    correctness: 0.66,
    notes:
      "Highest F1-score. Reasons most reliably from an AV engineering perspective. Occasionally suggests image fixes unprompted.",
  },
  claude: {
    id: "claude",
    name: "Claude (in-context)",
    vendor: "Anthropic",
    tagline: "Most conservative",
    f1: 0.49,
    correctness: 0.62,
    notes:
      "Could not be fine-tuned in our pipeline due to regional access; evaluated in-context only.",
  },
};

export interface DefectFinding {
  defect: DefectType;
  severity: Severity;
  /** Bounding-box-style overlay region (percent of image) */
  region: { x: number; y: number; width: number; height: number };
  /** Short headline shown on the chip */
  headline: string;
  /** Detailed model explanation, shown when expanded */
  explanation: string;
  /** Recommendation for the requirements engineer */
  recommendation: string;
  /** Per-model confidence */
  confidence: Record<ModelId, number>;
}

export interface Scenario {
  id: string;
  /** Section reference inside the mock requirements doc */
  ref: string;
  title: string;
  /** Caption from the requirements document */
  caption: string;
  imageUrl: string;
  findings: DefectFinding[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: "scn-001",
    ref: "REQ-AV-04.2.1",
    title: "Unsignalised intersection — multi-actor right-of-way",
    caption:
      "The vehicle shall yield to all conflicting traffic and pedestrians at an unsignalised four-way intersection before proceeding.",
    imageUrl: scenario1,
    findings: [
      {
        defect: "symbolic_ambiguity",
        severity: "medium",
        region: { x: 18, y: 22, width: 28, height: 30 },
        headline: "Vehicle colour may be read as semantically meaningful",
        explanation:
          "The red, blue and yellow vehicles in the diagram are coloured for visual distinction only, but the colours could be misinterpreted as conveying priority (e.g. 'red = emergency' or 'yellow = hazard'). Pre-fine-tuned VLMs flagged the red vehicle as 'priority' in 4 of 5 trials.",
        recommendation:
          "Replace solid fill colours with neutral grayscale outlines and label vehicles as V1 / V2 / V3 in the caption.",
        confidence: { "gpt-4": 0.82, gemini: 0.91, claude: 0.74 },
      },
      {
        defect: "symbolic_ambiguity",
        severity: "low",
        region: { x: 60, y: 55, width: 14, height: 22 },
        headline: "Pedestrian shirt colour interpreted as a hazard cue",
        explanation:
          "The yellow shirt on the crossing pedestrian was repeatedly interpreted by the base model as a high-visibility safety vest, implying a road worker. The fine-tuned model correctly identifies this as arbitrary.",
        recommendation:
          "Use silhouette-only pedestrian icons in requirement diagrams.",
        confidence: { "gpt-4": 0.69, gemini: 0.78, claude: 0.55 },
      },
      {
        defect: "focus_ambiguity",
        severity: "low",
        region: { x: 0, y: 0, width: 100, height: 100 },
        headline: "Subject vehicle is not visually distinguished",
        explanation:
          "The requirement applies to 'the vehicle' but no actor in the diagram is annotated as the ego vehicle. Reviewers must infer which car is the AV under specification.",
        recommendation:
          "Outline the ego vehicle in a distinct stroke or annotate it 'EGO' in the diagram.",
        confidence: { "gpt-4": 0.74, gemini: 0.81, claude: 0.62 },
      },
    ],
  },
  {
    id: "scn-002",
    ref: "REQ-AV-07.1.4",
    title: "Roundabout entry — yield behaviour",
    caption:
      "When approaching a roundabout, the vehicle shall yield to circulating traffic and obey the displayed yield sign.",
    imageUrl: scenario2,
    findings: [
      {
        defect: "background_ambiguity",
        severity: "high",
        region: { x: 38, y: 18, width: 24, height: 24 },
        headline: "Region-specific bilingual signage requires localisation context",
        explanation:
          "The yield sign uses Arabic / English co-signage, which is standard in the UAE but unusual in many AV training corpora. Reviewers from outside the GCC interpreted it as a non-standard regulatory sign in 3 of 5 trials.",
        recommendation:
          "Add an explicit 'Region: UAE — bilingual signage per Dubai RTA standard' note to the requirement.",
        confidence: { "gpt-4": 0.71, gemini: 0.88, claude: 0.66 },
      },
      {
        defect: "background_ambiguity",
        severity: "medium",
        region: { x: 12, y: 50, width: 76, height: 35 },
        headline: "Right-hand traffic convention not explicit",
        explanation:
          "The roundabout direction (counter-clockwise, right-hand drive) is implied by visual cues only. Inconsistent with EU/UK requirement examples elsewhere in the document.",
        recommendation:
          "State the driving-side convention in the requirement preamble for the section.",
        confidence: { "gpt-4": 0.68, gemini: 0.79, claude: 0.61 },
      },
    ],
  },
  {
    id: "scn-003",
    ref: "REQ-AV-12.3.7",
    title: "Dense urban intersection — conflict resolution",
    caption:
      "The vehicle shall detect and yield to vulnerable road users while negotiating a multi-actor urban intersection.",
    imageUrl: scenario3,
    findings: [
      {
        defect: "focus_ambiguity",
        severity: "critical",
        region: { x: 0, y: 0, width: 100, height: 100 },
        headline: "No identifiable focal subject in the scene",
        explanation:
          "At least seven road actors are present (two pedestrians, a cyclist, a delivery truck, three cars). The requirement uses the singular 'vulnerable road user' but the image does not isolate which actor is in scope. Both base and tuned models disagreed on the primary subject across all trials.",
        recommendation:
          "Crop or annotate the image to isolate the specific vulnerable road user this requirement covers, or split into multiple sub-requirements.",
        confidence: { "gpt-4": 0.86, gemini: 0.94, claude: 0.79 },
      },
      {
        defect: "scope_ambiguity",
        severity: "medium",
        region: { x: 0, y: 0, width: 50, height: 100 },
        headline: "Image scope exceeds the requirement",
        explanation:
          "The left half of the image contains background scenery that is not relevant to the conflict resolution behaviour described. Adds noise for both human reviewers and VLMs.",
        recommendation:
          "Tightly crop the image to the conflict zone and remove peripheral context.",
        confidence: { "gpt-4": 0.62, gemini: 0.7, claude: 0.5 },
      },
    ],
  },
  {
    id: "scn-004",
    ref: "REQ-AV-02.1.1",
    title: "Lane-keeping on suburban road",
    caption:
      "The vehicle shall maintain its lane within the marked lane boundaries.",
    imageUrl: scenario4,
    findings: [
      {
        defect: "scope_ambiguity",
        severity: "high",
        region: { x: 0, y: 0, width: 100, height: 100 },
        headline: "Image purpose is unclear without caption anchoring",
        explanation:
          "The image shows a generic empty road with no lane markings, no other actors, and no environmental cues. It is not clear whether this image illustrates the nominal case, an edge case (faded markings), or simply decoration. Tuned Gemini classified its purpose as ambiguous in 5 of 5 trials.",
        recommendation:
          "Either remove the image, replace it with one that shows clear lane markings, or add an explicit caption such as 'Nominal lane-keeping scenario — daylight, dry surface'.",
        confidence: { "gpt-4": 0.78, gemini: 0.93, claude: 0.71 },
      },
      {
        defect: "spatial_incompleteness",
        severity: "medium",
        region: { x: 0, y: 60, width: 100, height: 40 },
        headline: "Lane markings — the subject of the requirement — are absent",
        explanation:
          "The requirement is about staying inside the marked lane, but the image shows no visible lane markings. The visual evidence does not support the textual specification.",
        recommendation:
          "Replace with a road image that clearly shows lane lines, or annotate the absence as intentional (e.g. unmarked-road edge case).",
        confidence: { "gpt-4": 0.81, gemini: 0.85, claude: 0.69 },
      },
    ],
  },
  {
    id: "scn-005",
    ref: "REQ-AV-09.4.2",
    title: "Highway merge — correct vs incorrect manoeuvre",
    caption:
      "The vehicle shall complete a highway merge without forcing other vehicles to brake. The diagram below shows the correct and incorrect manoeuvre.",
    imageUrl: scenario5,
    findings: [
      {
        defect: "local_inconsistency",
        severity: "medium",
        region: { x: 50, y: 0, width: 50, height: 100 },
        headline:
          "Right panel contradicts the left without analysing the image as a whole",
        explanation:
          "When evaluated in isolation, the right panel describes a valid (if aggressive) merge. The 'incorrect' label only makes sense when the panels are read together. Pre-fine-tuned VLMs frequently treated the panels as independent scenarios, generating contradictory analyses.",
        recommendation:
          "Add a clear divider between panels and a panel-level annotation ('Fig 9.4.2a — Correct', 'Fig 9.4.2b — Incorrect').",
        confidence: { "gpt-4": 0.73, gemini: 0.86, claude: 0.6 },
      },
      {
        defect: "scope_ambiguity",
        severity: "low",
        region: { x: 0, y: 0, width: 100, height: 15 },
        headline: "No shared caption identifying the comparison structure",
        explanation:
          "The two-panel layout is a standard visual idiom for 'do / don't' but is not declared in the requirement text. New reviewers may parse it as a sequence rather than a comparison.",
        recommendation:
          "Add a caption that explicitly states the comparison structure.",
        confidence: { "gpt-4": 0.6, gemini: 0.71, claude: 0.52 },
      },
    ],
  },
  {
    id: "scn-006",
    ref: "REQ-AV-05.2.3",
    title: "Overtaking on a two-lane road",
    caption:
      "The vehicle shall only initiate an overtake when the oncoming lane is clear for the full duration of the manoeuvre.",
    imageUrl: scenario6,
    findings: [
      {
        defect: "spatial_incompleteness",
        severity: "critical",
        region: { x: 0, y: 0, width: 100, height: 35 },
        headline: "Road ahead — the safety-critical region — is not visible",
        explanation:
          "The requirement depends on the AV's ability to verify that the oncoming lane is clear. The reference image is cropped above the dashboard line, removing all visibility of the road ahead. This is the same class of omission identified in the 2018 Tesla X barrier case.",
        recommendation:
          "Replace with an image that shows the full forward field of view, including the oncoming lane up to a reasonable horizon distance.",
        confidence: { "gpt-4": 0.92, gemini: 0.96, claude: 0.84 },
      },
      {
        defect: "focus_ambiguity",
        severity: "medium",
        region: { x: 60, y: 30, width: 35, height: 50 },
        headline: "Unclear which vehicle is being overtaken",
        explanation:
          "The image shows two vehicles in proximity but does not annotate which one is the subject of the overtake. The side-mirror reflection adds further visual noise.",
        recommendation:
          "Outline the target vehicle and annotate the overtake direction with an arrow.",
        confidence: { "gpt-4": 0.66, gemini: 0.74, claude: 0.58 },
      },
    ],
  },
];

/** Aggregate counts shown in the dashboard */
export interface DefectSummary {
  defect: DefectType;
  count: number;
  highSeverity: number;
}

export function computeSummary(scenarios: Scenario[]): DefectSummary[] {
  const map = new Map<DefectType, DefectSummary>();
  for (const d of DEFECT_ORDER) {
    map.set(d, { defect: d, count: 0, highSeverity: 0 });
  }
  for (const s of scenarios) {
    for (const f of s.findings) {
      const entry = map.get(f.defect)!;
      entry.count += 1;
      if (f.severity === "high" || f.severity === "critical") {
        entry.highSeverity += 1;
      }
    }
  }
  return DEFECT_ORDER.map((d) => map.get(d)!);
}

export const SEVERITY_ORDER: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};
