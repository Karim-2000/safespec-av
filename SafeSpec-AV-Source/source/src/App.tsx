import React, { useState, useEffect, useMemo } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { ShieldAlert, ChevronRight, Activity, Cpu, Eye, FileSearch, Shield, CheckCircle2, AlertTriangle, AlertOctagon, XCircle, Info, RotateCcw, FileText } from "lucide-react";
import redBullLogo from "@/assets/brand/red-bull-basement-logo.png";
import { SpecSheet } from "@/SpecSheet";

import {
  SCENARIOS,
  DEFECT_DEFINITIONS,
  DEFECT_ORDER,
  MODELS,
  ModelId,
  DefectType,
  computeSummary,
  SEVERITY_ORDER
} from "@/data/scenarios";

type AppState = "hero" | "config" | "running" | "dashboard";

function App() {
  const [appState, setAppState] = useState<AppState>("hero");
  const [selectedModel, setSelectedModel] = useState<ModelId>("gemini");
  const [selectedDefects, setSelectedDefects] = useState<DefectType[]>([...DEFECT_ORDER]);
  const [showSpecSheet, setShowSpecSheet] = useState(false);

  useEffect(() => {
    const syncView = () => {
      const params = new URLSearchParams(window.location.search);
      setShowSpecSheet(params.get("view") === "spec-sheet" || window.location.hash === "#spec-sheet");
    };
    syncView();
    window.addEventListener("hashchange", syncView);
    window.addEventListener("popstate", syncView);
    return () => {
      window.removeEventListener("hashchange", syncView);
      window.removeEventListener("popstate", syncView);
    };
  }, []);

  const openSpecSheet = () => {
    if (window.location.protocol === "file:") {
      window.location.hash = "spec-sheet";
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set("view", "spec-sheet");
      window.history.pushState({}, "", url.toString());
    }
    setShowSpecSheet(true);
  };

  const closeSpecSheet = () => {
    if (window.location.protocol === "file:") {
      window.location.hash = "";
    } else {
      const url = new URL(window.location.href);
      url.searchParams.delete("view");
      url.hash = "";
      window.history.pushState({}, "", url.toString());
    }
    setShowSpecSheet(false);
  };

  if (showSpecSheet) {
    return <SpecSheet onBack={closeSpecSheet} />;
  }

  return (
    <TooltipProvider delayDuration={100}>
      <div className="min-h-screen bg-background text-foreground font-sans flex flex-col relative dark selection:bg-primary/30 selection:text-primary">
        <div className="bg-noise" />
        
        {/* Global Header */}
        <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setAppState("hero")}>
              <div className="bg-primary/10 p-2 rounded-md border border-primary/20">
                <ShieldAlert className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">SafeSpec<span className="text-primary"> AV</span></span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="hidden sm:inline-flex border-primary/20 bg-primary/5 text-primary text-xs font-mono rounded-sm">v1.2.0-beta</Badge>
              <div className="h-4 w-px bg-border hidden sm:block" />
              <img src={redBullLogo} alt="Red Bull Basement 2026" className="h-8 object-contain opacity-90" />
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col relative z-10 w-full">
          {appState === "hero" && (
            <HeroState onStart={() => setAppState("config")} />
          )}
          {appState === "config" && (
            <ConfigState 
              selectedModel={selectedModel} 
              setSelectedModel={setSelectedModel}
              selectedDefects={selectedDefects}
              setSelectedDefects={setSelectedDefects}
              onRun={() => setAppState("running")}
              onBack={() => setAppState("hero")}
            />
          )}
          {appState === "running" && (
            <RunningState onComplete={() => setAppState("dashboard")} />
          )}
          {appState === "dashboard" && (
            <DashboardState 
              modelId={selectedModel}
              defectTypes={selectedDefects}
              onReset={() => setAppState("config")}
            />
          )}
        </main>

        {/* Global Footer */}
        <footer className="mt-auto border-t border-border/50 bg-card/50 backdrop-blur z-10">
          <div className="container max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>Team: Karim Rashad, Nabil Bukhary, Maaz Ahmad</span>
                <span className="hidden md:inline">•</span>
                <span className="hidden md:inline">Advisor: Dr. Dana Dghaym</span>
                <span className="hidden md:inline">•</span>
                <span className="hidden md:inline">AUS</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={openSpecSheet}
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <FileText className="w-3 h-3" />
                  Spec Sheet
                </button>
                <div className="h-3 w-px bg-border" />
                <a href="https://ieeexplore.ieee.org/document/11072138" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">
                  <FileSearch className="w-3 h-3" />
                  IEEE Access Paper
                </a>
                <div className="h-3 w-px bg-border" />
                <span className="text-white/60">Red Bull Basement UAE 2026 — DIFC Gate</span>
              </div>
            </div>
          </div>
        </footer>
        <Toaster />
      </div>
    </TooltipProvider>
  );
}

function HeroState({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-24 animate-in fade-in zoom-in-95 duration-700">
      <div className="max-w-4xl">
        <Badge variant="outline" className="mb-6 border-white/10 bg-white/5 text-white/70 py-1.5 px-3 uppercase tracking-widest text-[10px] font-mono">
          IEEE Published Research • National Finals 2026
        </Badge>
        
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
          Visual defects in AV requirements documents are a <span className="text-destructive inline-block">safety-critical liability.</span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-muted-foreground font-light max-w-2xl mb-12 leading-relaxed">
          We catch them in seconds. SafeSpec AV is an automated Vision Language Model platform that detects ambiguity, inconsistency, and missing context in autonomous-vehicle Software Requirements Specifications.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
          <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base font-medium rounded-none bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_-10px_rgba(0,184,255,0.4)] transition-all hover:shadow-[0_0_60px_-10px_rgba(0,184,255,0.6)]" onClick={onStart}>
            <Activity className="w-5 h-5 mr-2" />
            Run analysis on sample SRS
          </Button>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base font-medium rounded-none border-border/50 text-muted-foreground opacity-50 cursor-not-allowed">
                  Upload your own SRS
                </Button>
              </div>
            </TooltipTrigger>
            <TooltipContent className="font-mono text-xs border-border bg-card">
              Available in the live product
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Case Study Callout */}
      <div className="mt-8 border-l-2 border-destructive/50 pl-6 py-2 max-w-3xl">
        <div className="flex items-center gap-2 text-destructive mb-2">
          <AlertOctagon className="w-4 h-4" />
          <span className="font-mono text-xs uppercase tracking-wider font-bold">The Founding Incident: 2018 Tesla X Crash</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A fatal collision occurred when an autopilot system misinterpreted a faded lane line near a concrete barrier. Ambiguous visual engineering requirements directly contribute to edge-case failures. SafeSpec AV ensures visual context is as rigorous as the code it specifies.
        </p>
      </div>
    </div>
  );
}

function ConfigState({ 
  selectedModel, 
  setSelectedModel, 
  selectedDefects, 
  setSelectedDefects,
  onRun,
  onBack
}: { 
  selectedModel: ModelId, 
  setSelectedModel: (v: ModelId) => void,
  selectedDefects: DefectType[],
  setSelectedDefects: (v: DefectType[]) => void,
  onRun: () => void,
  onBack: () => void
}) {
  
  const toggleDefect = (id: DefectType) => {
    if (selectedDefects.includes(id)) {
      setSelectedDefects(selectedDefects.filter(d => d !== id));
    } else {
      setSelectedDefects([...selectedDefects, id]);
    }
  };

  const selectAll = () => setSelectedDefects([...DEFECT_ORDER]);
  const clearAll = () => setSelectedDefects([]);

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-4 py-8 animate-in slide-in-from-bottom-8 fade-in duration-500">
      <div className="mb-8">
        <Button variant="ghost" size="sm" className="mb-4 text-muted-foreground font-mono text-xs hover:text-white" onClick={onBack}>
          <ChevronRight className="w-4 h-4 mr-1 rotate-180" /> Back
        </Button>
        <h2 className="font-display text-3xl font-bold text-white mb-2">Configure Analysis Run</h2>
        <p className="text-muted-foreground">Select the defect taxonomy and inference model for this batch.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4 border-b border-border/50 pb-4">
            <h3 className="font-mono text-sm uppercase tracking-wider text-white/80 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Target Defect Classes
            </h3>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={selectAll} className="text-xs h-7 font-mono">All</Button>
              <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs h-7 font-mono">Clear</Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DEFECT_ORDER.map((defectId) => {
              const def = DEFECT_DEFINITIONS[defectId];
              const isSelected = selectedDefects.includes(defectId);
              return (
                <div 
                  key={defectId}
                  className={`relative overflow-hidden border rounded-sm p-4 transition-colors cursor-pointer ${isSelected ? 'bg-primary/10 border-primary/40' : 'bg-card/30 border-border/40 hover:border-border'}`}
                  onClick={() => toggleDefect(defectId)}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox 
                      checked={isSelected} 
                      className={`mt-1 ${isSelected ? 'border-primary bg-primary text-primary-foreground' : ''}`}
                    />
                    <div>
                      <div className="font-medium text-sm text-white mb-1">{def.name}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-2">{def.description}</p>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="text-[10px] font-mono text-primary/70 uppercase tracking-wide inline-flex items-center gap-1 hover:text-primary" onClick={(e) => e.stopPropagation()}>
                            <Info className="w-3 h-3" /> View Example
                          </span>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs font-mono text-xs bg-card border-border">
                          {def.example}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="mb-4 border-b border-border/50 pb-4">
            <h3 className="font-mono text-sm uppercase tracking-wider text-white/80 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Inference Model
            </h3>
          </div>
          
          <RadioGroup value={selectedModel} onValueChange={(v) => setSelectedModel(v as ModelId)} className="space-y-3">
            {(Object.keys(MODELS) as ModelId[]).map((mId) => {
              const mod = MODELS[mId];
              return (
                <div 
                  key={mId}
                  className={`border rounded-sm p-4 cursor-pointer transition-colors ${selectedModel === mId ? 'bg-card border-primary/50 shadow-[inset_2px_0_0_0_rgba(0,184,255,1)]' : 'bg-card/30 border-border/40 hover:border-border'}`}
                  onClick={() => setSelectedModel(mId)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value={mId} id={mId} className="border-muted-foreground text-primary" />
                      <label htmlFor={mId} className="font-medium text-sm text-white cursor-pointer">{mod.name}</label>
                    </div>
                    {mId === "gemini" && <Badge variant="secondary" className="text-[10px] font-mono py-0 h-5 bg-primary/20 text-primary border-none">Recommended</Badge>}
                  </div>
                  <div className="pl-6 space-y-2">
                    <div className="text-xs text-muted-foreground">{mod.tagline}</div>
                    <div className="flex items-center gap-4 text-[10px] font-mono text-white/50">
                      <div className="flex flex-col">
                        <span className="uppercase">F1-Score</span>
                        <span className="text-white">{(mod.f1 * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="uppercase">Correctness</span>
                        <span className="text-white">{(mod.correctness * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </RadioGroup>
        </div>
      </div>

      <div className="mt-12 flex justify-end border-t border-border/50 pt-6">
        <Button 
          size="lg" 
          onClick={onRun}
          disabled={selectedDefects.length === 0}
          className="h-12 px-8 font-mono tracking-wide uppercase text-xs rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Initialize Scan Engine <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

function RunningState({ onComplete }: { onComplete: () => void }) {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalTime = 3000; // 3 seconds total
    const intervalTime = 50;
    const steps = totalTime / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = (currentStep / steps) * 100;
      setProgress(newProgress);
      
      const scnIndex = Math.floor((newProgress / 100) * SCENARIOS.length);
      if (scnIndex < SCENARIOS.length) {
        setCurrentScenarioIndex(scnIndex);
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  const currentScenario = SCENARIOS[currentScenarioIndex] || SCENARIOS[0];

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-4 py-12 animate-in fade-in duration-300">
      <div className="w-full text-center mb-8 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full border border-primary/20 mb-2">
          <Activity className="w-8 h-8 text-primary animate-pulse" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white tracking-tight">Running Inference Engine</h2>
        <p className="font-mono text-sm text-primary uppercase tracking-widest">
          Analysing scenario {currentScenarioIndex + 1} of {SCENARIOS.length} — {currentScenario.ref}
        </p>
      </div>

      <div className="w-full max-w-2xl relative overflow-hidden rounded-sm border border-border/50 bg-card/50 aspect-[21/9] mb-8 shadow-2xl">
        {SCENARIOS.map((scn, idx) => (
          <img 
            key={scn.id}
            src={scn.imageUrl} 
            alt="Scanning" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-150 grayscale contrast-125 opacity-40 ${idx === currentScenarioIndex ? 'opacity-80' : 'opacity-0'}`} 
          />
        ))}
        {/* Scanning line effect */}
        <div 
          className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-transparent via-primary/20 to-primary border-b-2 border-primary"
          style={{ 
            height: '20%',
            top: `${(progress * 2) % 100}%`,
            transition: 'top 50ms linear'
          }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDQwIEwgNDAgNDAgNDAgMCBMIDAgMCBaIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] pointer-events-none" />
      </div>

      <div className="w-full max-w-2xl space-y-2">
        <div className="flex justify-between text-[10px] font-mono text-muted-foreground uppercase">
          <span>Processing Pipeline</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-1 rounded-none bg-card border border-border overflow-hidden" />
      </div>
    </div>
  );
}

function DashboardState({ 
  modelId, 
  defectTypes,
  onReset 
}: { 
  modelId: ModelId, 
  defectTypes: DefectType[],
  onReset: () => void 
}) {
  const model = MODELS[modelId];
  
  // Filter scenarios based on selected defect types (if a scenario has at least one finding of the selected types)
  const filteredScenarios = useMemo(() => {
    return SCENARIOS.map(s => ({
      ...s,
      findings: s.findings.filter(f => defectTypes.includes(f.defect))
    })).filter(s => s.findings.length > 0);
  }, [defectTypes]);

  const summary = useMemo(() => computeSummary(filteredScenarios), [filteredScenarios]);
  
  const totalFindings = summary.reduce((acc, curr) => acc + curr.count, 0);
  const criticalFindings = filteredScenarios.flatMap(s => s.findings).filter(f => f.severity === 'critical').length;
  const highFindings = filteredScenarios.flatMap(s => s.findings).filter(f => f.severity === 'high').length;
  const medFindings = filteredScenarios.flatMap(s => s.findings).filter(f => f.severity === 'medium').length;
  const lowFindings = filteredScenarios.flatMap(s => s.findings).filter(f => f.severity === 'low').length;

  const criticalityScore = Math.min(100, Math.round(((criticalFindings * 10) + (highFindings * 5) + (medFindings * 2) + lowFindings) / Math.max(1, filteredScenarios.length) * 10));

  const getSeverityIcon = (sev: string) => {
    switch(sev) {
      case 'critical': return <XCircle className="w-3 h-3" />;
      case 'high': return <AlertOctagon className="w-3 h-3" />;
      case 'medium': return <AlertTriangle className="w-3 h-3" />;
      case 'low': return <Info className="w-3 h-3" />;
      default: return <Shield className="w-3 h-3" />;
    }
  };

  return (
    <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-8 animate-in fade-in duration-500">
      
      {/* Dashboard Header Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-card/50 border-border/50 rounded-sm rounded-tl-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
          <CardHeader className="pb-2 pt-5">
            <CardTitle className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Criticality Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-display font-bold text-white">{criticalityScore}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2 font-mono">Higher = more liability</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 rounded-sm">
          <CardHeader className="pb-2 pt-5">
            <CardTitle className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Total Defects</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-5xl font-display font-bold text-white">{totalFindings}</span>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-[10px] font-mono bg-destructive/10 text-destructive border-destructive/20">{criticalFindings} CRIT</Badge>
              <Badge variant="outline" className="text-[10px] font-mono bg-orange-500/10 text-orange-500 border-orange-500/20">{highFindings} HIGH</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 rounded-sm md:col-span-2 flex flex-col justify-center">
          <CardContent className="pt-6">
            <div className="space-y-3">
              {summary.filter(s => s.count > 0).slice(0, 3).map(s => (
                <div key={s.defect} className="flex items-center gap-3">
                  <div className="w-32 text-xs font-mono text-muted-foreground truncate">{DEFECT_DEFINITIONS[s.defect].shortName}</div>
                  <Progress value={(s.count / totalFindings) * 100} className="h-1.5 flex-1 bg-muted/50 [&>div]:bg-primary" />
                  <div className="w-6 text-right text-xs font-mono text-white">{s.count}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left column: Model Intel & Controls */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="sticky top-24 space-y-6">
            <div className="bg-card border border-border/50 rounded-sm p-4">
              <h3 className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                <Cpu className="w-3 h-3" /> Active Model
              </h3>
              <div className="font-medium text-sm text-white mb-1">{model.name}</div>
              <div className="text-xs text-muted-foreground mb-4 leading-relaxed">{model.notes}</div>
              
              <div className="space-y-2 pt-3 border-t border-border/50">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-muted-foreground">F1-Score</span>
                  <span className="text-white">{(model.f1 * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-muted-foreground">Correctness</span>
                  <span className="text-white">{(model.correctness * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full font-mono text-xs uppercase tracking-wider h-10 rounded-sm border-border/50 hover:bg-white/5 hover:text-white transition-colors" onClick={onReset}>
              <RotateCcw className="w-3 h-3 mr-2" /> New Run
            </Button>
          </div>
        </div>

        {/* Right column: Scenario Cards */}
        <div className="flex-1 space-y-8">
          <div className="flex items-center gap-3 border-b border-border/50 pb-2">
            <h2 className="font-display text-xl font-bold text-white">Analysis Results</h2>
            <Badge variant="outline" className="font-mono text-[10px] bg-primary/10 text-primary border-primary/20 rounded-sm">
              {filteredScenarios.length} Scenarios Processed
            </Badge>
          </div>

          {filteredScenarios.map((scenario, sIdx) => (
            <Card key={scenario.id} className="bg-card/30 border-border/50 rounded-sm overflow-hidden animate-in slide-in-from-bottom-4 fade-in fill-mode-both" style={{ animationDelay: `${sIdx * 100}ms` }}>
              <div className="flex flex-col md:flex-row">
                
                {/* Image & Bounding Boxes */}
                <div className="w-full md:w-2/5 relative bg-black/50 border-b md:border-b-0 md:border-r border-border/50">
                  <img src={scenario.imageUrl} alt={scenario.title} className="w-full h-full object-cover opacity-80" />
                  
                  {/* Annotations */}
                  {scenario.findings.map((finding, fIdx) => (
                    <div 
                      key={fIdx}
                      className={`bounding-box box-severity-${finding.severity}`}
                      style={{
                        left: `${finding.region.x}%`,
                        top: `${finding.region.y}%`,
                        width: `${finding.region.width}%`,
                        height: `${finding.region.height}%`,
                      }}
                    >
                      <div className={`corner-tl corner-severity-${finding.severity}`} />
                      <div className={`corner-tr corner-severity-${finding.severity}`} />
                      <div className={`corner-bl corner-severity-${finding.severity}`} />
                      <div className={`corner-br corner-severity-${finding.severity}`} />
                      <div className={`absolute -top-6 left-0 px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase whitespace-nowrap severity-${finding.severity}`}>
                        {DEFECT_DEFINITIONS[finding.defect].shortName}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="w-full md:w-3/5 flex flex-col">
                  <div className="p-4 md:p-6 border-b border-border/50 bg-card/40">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-primary">{scenario.ref}</span>
                      <span className="text-xs text-muted-foreground line-clamp-1">{scenario.title}</span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed font-serif italic border-l-2 border-muted pl-3">
                      "{scenario.caption}"
                    </p>
                  </div>

                  <div className="p-0">
                    <Accordion type="multiple" className="w-full">
                      {scenario.findings.sort((a,b) => SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity]).map((finding, fIdx) => (
                        <AccordionItem value={`item-${fIdx}`} key={fIdx} className="border-border/30 px-4 md:px-6">
                          <AccordionTrigger className="hover:no-underline py-4 text-left group">
                            <div className="flex items-start gap-3 w-full pr-4">
                              <div className={`mt-0.5 p-1 rounded-sm severity-${finding.severity} bg-opacity-20`}>
                                {getSeverityIcon(finding.severity)}
                              </div>
                              <div className="flex-1 flex flex-col gap-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Badge variant="outline" className={`text-[9px] font-mono rounded-[2px] uppercase severity-${finding.severity}`}>
                                    {finding.severity}
                                  </Badge>
                                  <span className="text-[10px] font-mono text-muted-foreground uppercase border border-border/50 px-1.5 py-0.5 rounded-[2px] bg-card">
                                    {DEFECT_DEFINITIONS[finding.defect].shortName}
                                  </span>
                                </div>
                                <span className="text-sm font-medium text-white group-hover:text-primary transition-colors leading-snug">
                                  {finding.headline}
                                </span>
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-5 pt-1 pl-[2.25rem]">
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-[10px] font-mono text-muted-foreground uppercase mb-1">Explanation</h4>
                                <p className="text-xs text-white/80 leading-relaxed">{finding.explanation}</p>
                              </div>
                              <div>
                                <h4 className="text-[10px] font-mono text-primary/80 uppercase mb-1 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" /> Recommendation
                                </h4>
                                <p className="text-xs text-white/90 leading-relaxed bg-primary/5 border border-primary/20 p-2 rounded-sm">
                                  {finding.recommendation}
                                </p>
                              </div>
                              <div className="pt-2 border-t border-border/30 flex items-center gap-4">
                                <span className="text-[10px] font-mono text-muted-foreground uppercase">Model Confidence:</span>
                                <div className="flex items-center gap-3">
                                  <span className={`text-xs font-mono ${modelId === 'gpt-4' ? 'text-white font-bold' : 'text-muted-foreground'}`}>GPT-4: {(finding.confidence['gpt-4'] * 100).toFixed(0)}%</span>
                                  <span className={`text-xs font-mono ${modelId === 'gemini' ? 'text-white font-bold' : 'text-muted-foreground'}`}>Gemini: {(finding.confidence['gemini'] * 100).toFixed(0)}%</span>
                                  <span className={`text-xs font-mono ${modelId === 'claude' ? 'text-white font-bold' : 'text-muted-foreground'}`}>Claude: {(finding.confidence['claude'] * 100).toFixed(0)}%</span>
                                </div>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          
          {filteredScenarios.length === 0 && (
            <div className="text-center py-12 border border-dashed border-border/50 rounded-sm bg-card/20">
              <Shield className="w-8 h-8 mx-auto text-muted-foreground mb-3 opacity-50" />
              <h3 className="text-sm font-medium text-white mb-1">No defects found</h3>
              <p className="text-xs text-muted-foreground">Try selecting different defect classes or model.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
