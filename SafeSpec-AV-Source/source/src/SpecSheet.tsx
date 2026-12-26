import { QRCodeSVG } from "qrcode.react";
import {
  ShieldAlert,
  AlertOctagon,
  FileSearch,
  Printer,
  ArrowLeft,
  Languages,
  Layers,
  Crosshair,
  Maximize2,
  GitCompareArrows,
  SquareDashedBottom,
  Cpu,
  Trophy,
} from "lucide-react";
import redBullLogo from "@/assets/brand/red-bull-basement-logo.png";
import {
  DEFECT_ORDER,
  DEFECT_DEFINITIONS,
  MODELS,
  ModelId,
  DefectType,
} from "@/data/scenarios";

interface SpecSheetProps {
  onBack: () => void;
}

const DEFECT_ACCENTS: Record<
  DefectType,
  { color: string; bg: string; tint: string; icon: typeof Languages }
> = {
  symbolic_ambiguity: {
    color: "#0099E5",
    bg: "rgba(0,153,229,0.06)",
    tint: "rgba(0,153,229,0.18)",
    icon: Languages,
  },
  background_ambiguity: {
    color: "#14B8A6",
    bg: "rgba(20,184,166,0.06)",
    tint: "rgba(20,184,166,0.18)",
    icon: Layers,
  },
  focus_ambiguity: {
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.06)",
    tint: "rgba(245,158,11,0.18)",
    icon: Crosshair,
  },
  scope_ambiguity: {
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.06)",
    tint: "rgba(139,92,246,0.18)",
    icon: Maximize2,
  },
  local_inconsistency: {
    color: "#E63946",
    bg: "rgba(230,57,70,0.06)",
    tint: "rgba(230,57,70,0.18)",
    icon: GitCompareArrows,
  },
  spatial_incompleteness: {
    color: "#EC4899",
    bg: "rgba(236,72,153,0.06)",
    tint: "rgba(236,72,153,0.18)",
    icon: SquareDashedBottom,
  },
};

const SPECTRUM_COLORS = DEFECT_ORDER.map((d) => DEFECT_ACCENTS[d].color);

const MODEL_ACCENTS: Record<ModelId, string> = {
  "gpt-4": "#10B981",
  gemini: "#0099E5",
  claude: "#A855F7",
};

export function SpecSheet({ onBack }: SpecSheetProps) {
  const liveDemoUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://safespec-av.example.com";

  const isLocal = typeof window !== "undefined" &&
    (window.location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname));

  return (
    <div className="spec-sheet-root min-h-screen bg-neutral-200 py-10 print:bg-white print:py-0">
      {/* Screen-only toolbar */}
      <div className="print:hidden max-w-[210mm] mx-auto mb-4 flex items-center justify-between px-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-mono text-neutral-700 hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" /> Back to demo
        </button>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-mono uppercase tracking-wide hover:bg-neutral-800"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF
        </button>
      </div>

      {/* The sheet */}
      <div className="spec-sheet-page mx-auto bg-white text-neutral-900 shadow-2xl print:shadow-none relative">
        {/* Top spectrum strip — represents the 6 defect classes */}
        <div className="absolute top-0 left-0 right-0 flex h-[6px]">
          {SPECTRUM_COLORS.map((c, i) => (
            <div
              key={i}
              className="flex-1"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="h-full w-full flex flex-col">
          {/* Header bar */}
          <header className="flex items-start justify-between border-b-2 border-black pb-4 mb-5 flex-none pt-2">
            <div className="flex items-center gap-3">
              <div
                className="p-2 rounded-sm text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #000 0%, #0099E5 100%)",
                }}
              >
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-3xl tracking-tight leading-none">
                  SafeSpec<span className="text-[#0099E5]"> AV</span>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-500 mt-1">
                  Vision Language Models for Autonomous-Vehicle Requirements
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <img
                src={redBullLogo}
                alt="Red Bull Basement 2026"
                className="h-9 object-contain"
              />
              <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                National Finals · UAE 2026
              </div>
            </div>
          </header>

          {/* Headline — soft tinted background block */}
          <section
            className="mb-5 flex-none px-4 py-3 rounded-sm border-l-[3px]"
            style={{
              borderLeftColor: "#0099E5",
              background:
                "linear-gradient(90deg, rgba(0,153,229,0.08) 0%, rgba(230,57,70,0.04) 100%)",
            }}
          >
            <h1 className="font-display font-bold text-[28px] leading-[1.15] tracking-tight">
              Visual defects in AV requirements documents are a{" "}
              <span className="text-[#E63946]">safety-critical liability.</span>
            </h1>
            <p className="text-[13px] leading-relaxed text-neutral-700 mt-2.5">
              SafeSpec AV is an automated VLM platform that detects ambiguity,
              inconsistency, and missing context in autonomous-vehicle Software
              Requirements Specifications — catching edge-case failures before
              they reach the road.
            </p>
          </section>

          {/* Founding incident */}
          <section className="mb-5 border-l-[3px] border-[#E63946] pl-3 py-1 flex-none">
            <div className="flex items-center gap-2 text-[#E63946] mb-1">
              <AlertOctagon className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                Founding Incident · 2018 Tesla X Crash
              </span>
            </div>
            <p className="text-[11.5px] text-neutral-700 leading-relaxed">
              A fatal collision occurred when an autopilot system misinterpreted
              a faded lane line near a concrete barrier. Ambiguous visual
              requirements directly contribute to edge-case failures.
            </p>
          </section>

          {/* Defect grid — grows to absorb extra space */}
          <section className="mb-5 flex flex-col flex-1 min-h-0">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 border-b border-neutral-300 pb-1.5 mb-3 flex-none">
              Six Defect Classes Detected
            </h2>
            <div className="grid grid-cols-3 grid-rows-2 gap-2.5 flex-1 min-h-0">
              {DEFECT_ORDER.map((id, idx) => {
                const def = DEFECT_DEFINITIONS[id];
                const accent = DEFECT_ACCENTS[id];
                const Icon = accent.icon;
                return (
                  <div
                    key={id}
                    className="relative border p-2.5 pt-3 flex flex-col"
                    style={{
                      borderColor: accent.tint,
                      backgroundColor: accent.bg,
                    }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px]"
                      style={{ backgroundColor: accent.color }}
                    />
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          className="p-1 rounded-sm flex-none"
                          style={{ backgroundColor: accent.color }}
                        >
                          <Icon className="w-3 h-3 text-white" />
                        </div>
                        <span className="font-display font-bold text-[12px] leading-tight">
                          {def.name}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[10px] font-bold flex-none"
                        style={{ color: accent.color }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-neutral-700 leading-snug">
                      {def.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Model benchmark + QR — grows to absorb extra space */}
          <section className="mb-5 grid grid-cols-[1fr_auto] gap-5 flex-1 min-h-0">
            <div className="flex flex-col">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 border-b border-neutral-300 pb-1.5 mb-3 flex-none flex items-center gap-2">
                <Cpu className="w-3 h-3" /> Model Benchmark · IEEE Published
              </h2>
              <table className="w-full text-[12px] flex-1">
                <thead>
                  <tr className="text-left text-neutral-500 font-mono text-[9px] uppercase tracking-wider border-b border-neutral-200">
                    <th className="py-2 pr-2 font-normal w-[170px]">Model</th>
                    <th className="py-2 px-2 font-normal w-[90px]">F1</th>
                    <th className="py-2 px-2 font-normal w-[90px]">Correctness</th>
                    <th className="py-2 pl-2 font-normal">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {(Object.keys(MODELS) as ModelId[]).map((mid) => {
                    const m = MODELS[mid];
                    const isRec = mid === "gemini";
                    const modelColor = MODEL_ACCENTS[mid];
                    return (
                      <tr
                        key={mid}
                        className="border-b border-neutral-100 align-middle"
                        style={
                          isRec
                            ? { backgroundColor: "rgba(0,153,229,0.05)" }
                            : undefined
                        }
                      >
                        <td className="py-3 pr-2 font-medium">
                          <div className="flex items-center gap-2">
                            <span
                              className="inline-block w-1.5 h-1.5 rounded-full flex-none"
                              style={{ backgroundColor: modelColor }}
                            />
                            <span className="whitespace-nowrap">{m.name}</span>
                          </div>
                          {isRec && (
                            <span className="inline-flex items-center gap-1 mt-1 ml-3.5 px-1.5 py-0.5 text-[8px] font-mono text-white uppercase tracking-wider rounded-sm bg-[#0099E5]">
                              <Trophy className="w-2.5 h-2.5" /> Our Pick
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-2">
                          <ScoreBar
                            value={m.f1}
                            color={modelColor}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <ScoreBar
                            value={m.correctness}
                            color={modelColor}
                          />
                        </td>
                        <td className="py-3 pl-2 text-neutral-600 text-[11px] leading-snug">
                          {m.tagline}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-center self-center">
              {isLocal ? (
                <div className="border border-neutral-200 p-3 w-[135px] min-h-[135px] flex flex-col items-center justify-center text-center">
                  <ShieldAlert className="w-8 h-8 text-[#0099E5] mb-2" />
                  <div className="text-xs font-bold">LOCAL DEMO</div>
                  <p className="mt-1 text-[10px] text-neutral-600">Open the offline SafeSpec AV file on this device.</p>
                  <p className="mt-1 text-[9px] text-neutral-500">No public QR link</p>
                </div>
              ) : (
                <>
              <div
                className="p-2"
                style={{
                  background:
                    "linear-gradient(135deg, #0099E5 0%, #E63946 100%)",
                }}
              >
                <div className="bg-white p-2">
                  <QRCodeSVG
                    value={liveDemoUrl}
                    size={114}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#000000"
                  />
                </div>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-700 mt-2 text-center">
                Try the Live Demo
              </div>
                </>
              )}
            </div>
          </section>

          {/* Footer info: team + paper */}
          <section className="grid grid-cols-2 gap-5 pt-4 border-t-2 border-black flex-none">
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 mb-2">
                Team · American University of Sharjah
              </h3>
              <ul className="text-[12px] space-y-0.5 leading-tight">
                <li className="font-medium">Karim Rashad</li>
                <li className="font-medium">Nabil Bukhary</li>
                <li className="font-medium">Maaz Ahmad</li>
                <li className="text-neutral-600 mt-1.5 text-[10.5px]">
                  Faculty advisor: Dr. Dana Dghaym
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 mb-2">
                Published Research
              </h3>
              <a
                href="https://ieeexplore.ieee.org/document/11072138"
                className="inline-flex items-center gap-1.5 text-[12px] text-[#0099E5] font-medium hover:underline"
              >
                <FileSearch className="w-3 h-3" />
                ieeexplore.ieee.org/document/11072138
              </a>
              <p className="text-[10.5px] text-neutral-600 mt-1.5 leading-snug">
                Peer-reviewed taxonomy and evaluation of VLMs on AV
                requirements documents — IEEE Access.
              </p>
            </div>
          </section>

          {/* Brand strip */}
          <footer
            className="mt-4 -mx-[14mm] -mb-[14mm] text-white px-[14mm] py-2.5 flex items-center justify-between flex-none"
            style={{
              background:
                "linear-gradient(90deg, #000 0%, #111827 60%, #0099E5 100%)",
            }}
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.25em]">
              Red Bull Basement UAE 2026 · National Finals · DIFC Gate
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white">
              safespec.av
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}

function ScoreBar({ value, color }: { value: number; color: string }) {
  const pct = Math.round(value * 100);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex-1 h-1.5 bg-neutral-200 rounded-sm overflow-hidden">
        <div
          className="h-full rounded-sm"
          style={{
            width: `${pct}%`,
            backgroundColor: color,
          }}
        />
      </div>
      <span
        className="font-mono text-[10px] font-semibold tabular-nums"
        style={{ color }}
      >
        {pct}%
      </span>
    </div>
  );
}
