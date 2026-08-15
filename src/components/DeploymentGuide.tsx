import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket, Globe, CloudUpload, Banknote, Copy, Check,
  Download, BadgeCheck, ChevronRight, Eye, EyeOff,
  SlidersHorizontal, TriangleAlert, ShieldCheck, Flame,
} from "lucide-react";
import type { DeploymentStep, LaunchCheckItem } from "@/types";
import { DEPLOYMENT_STEPS, LAUNCH_CHECKLIST } from "@/data/departmentsData";

interface DeploymentGuideProps {
  onClose: () => void;
}

const PLATFORM_META = {
  vercel: { label: "Vercel Hosting", icon: CloudUpload, color: "text-slate-700", chip: "bg-slate-100 text-slate-700" },
  netlify: { label: "Netlify Hosting", icon: Globe, color: "text-cyan-600", chip: "bg-cyan-50 text-cyan-600" },
  domain: { label: "Custom Domain (.co.ke)", icon: SlidersHorizontal, color: "text-amber-600", chip: "bg-amber-50 text-amber-600" },
  mpesa: { label: "M-Pesa M-PESA Daraja", icon: Banknote, color: "text-green-600", chip: "bg-green-50 text-green-600" },
} as const;

type PlatformKey = keyof typeof PLATFORM_META;

export default function DeploymentGuide({ onClose }: DeploymentGuideProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>("vercel");
  const [copied, setCopied] = useState<string | null>(null);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [showSecrets, setShowSecrets] = useState(false);

  const platforms = Object.keys(PLATFORM_META) as PlatformKey[];
  const steps = DEPLOYMENT_STEPS.filter((s) => s.platform === activePlatform);
  const totalChecked = LAUNCH_CHECKLIST.filter((c) => checkedMap[c.id]).length;
  const progress = Math.round((totalChecked / LAUNCH_CHECKLIST.length) * 100);

  function handleCopy(code: string, id: string) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 1600);
  }

  function exportChecklist() {
    const lines = LAUNCH_CHECKLIST.map(
      (c) => "[" + (checkedMap[c.id] ? "x" : " ") + "] (" + c.category + ") " + c.label
    ).join(String.fromCharCode(10));
    const blob = new Blob(
      ["Mtaani Skills - Go-Live Checklist" + String.fromCharCode(10) + "*".repeat(32) + String.fromCharCode(10) + lines + String.fromCharCode(10)],
      { type: "text/plain;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mtaani-skills-go-live-checklist.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50/70">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <Rocket className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Deploy Online &amp; Launch</h1>
                <p className="text-xs text-emerald-100/70">Ship Mtaani Skills to production on Vercel or Netlify</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-all active:scale-[0.98]"
            >
              Exit launch guide
            </button>
          </div>

          {/* Progress */}
          <div className="mt-6 bg-white/10 backdrop-blur rounded-2xl border border-white/10 p-4">
            <div className="flex items-center justify-between text-xs text-emerald-100/80 mb-2">
              <span className="font-medium">Go-Live Readiness</span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className={`w-4 h-4 ${progress === 100 ? "text-emerald-300" : "text-amber-300"}`} />
                {progress}% ({totalChecked}/{LAUNCH_CHECKLIST.length} checks)
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step-by-step guide */}
        <div className="lg:col-span-2 space-y-6">
          {/* Platform tabs */}
          <div className="bg-white rounded-2xl border border-slate-200/60 p-2 flex gap-1 overflow-x-auto scrollbar-hide">
            {platforms.map((key) => {
              const meta = PLATFORM_META[key];
              const Icon = meta.icon;
              const active = activePlatform === key;
              return (
                <button
                  key={key}
                  onClick={() => setActivePlatform(key)}
                  className={`flex items-center gap-2 whitespace-nowrap flex-1 px-3 py-2.5 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
                    active
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-white" : meta.color}`} />
                  <span className="hidden sm:block">{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Steps */}
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="space-y-3"
              >
                {steps.map((step, i) => (
                  <StepCard key={step.id} step={step} index={i} copied={copied} onCopy={handleCopy} showSecrets={showSecrets} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* M-Pesa secret toggle */}
          {activePlatform === "mpesa" && (
            <div className="flex items-center justify-between bg-white rounded-2xl border border-slate-200/60 p-4">
              <div className="flex items-start gap-2.5">
                <LockIcon />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Keep your passkey &amp; secrets private</p>
                  <p className="text-xs text-slate-500">Toggle to reveal the STK push example payload for the sandbox callback.</p>
                </div>
              </div>
              <button
                onClick={() => setShowSecrets(!showSecrets)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-all active:scale-[0.98]"
              >
                {showSecrets ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showSecrets ? "Hide" : "Reveal"}
              </button>
            </div>
          )}
        </div>

        {/* Go-live checklist */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-5 h-fit lg:sticky lg:top-24">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Go-Live Checklist
            </h3>
            <button
              onClick={exportChecklist}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-all active:scale-[0.98]"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          </div>

          <div className="space-y-2">
            {LAUNCH_CHECKLIST.map((item) => (
              <label
                key={item.id}
                className="flex items-start gap-2.5 cursor-pointer group"
              >
                <button
                  onClick={() =>
                    setCheckedMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-all active:scale-90 ${
                    checkedMap[item.id]
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "border-slate-300 group-hover:border-emerald-400"
                  }`}
                >
                  {checkedMap[item.id] && <Check className="w-3.5 h-3.5" />}
                </button>
                <span
                  className={`text-xs leading-snug ${
                    checkedMap[item.id] ? "text-slate-400 line-through" : "text-slate-600"
                  }`}
                >
                  {item.label}
                </span>
              </label>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2.5 text-xs">
            <span className="text-slate-500">Readiness</span>
            <span className="font-bold text-emerald-600">{progress}%</span>
          </div>

          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 text-xs font-medium text-amber-700"
            >
              <Flame className="w-4 h-4 text-amber-500" />
              You are ready to go live. Karibu sana and good luck!
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-slate-600">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    </div>
  );
}

function StepCard({
  step,
  index,
  copied,
  onCopy,
  showSecrets,
}: {
  step: DeploymentStep;
  index: number;
  copied: string | null;
  onCopy: (code: string, id: string) => void;
  showSecrets: boolean;
}) {
  const meta = PLATFORM_META[step.platform as PlatformKey];
  const Icon = meta.icon;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 p-5">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold shrink-0">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h4 className="text-sm font-semibold text-slate-800">{step.title}</h4>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${meta.chip}`}>
              {meta.label}
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
        </div>
      </div>

      {step.code && (
        <div className="mt-3 ml-12">
          {step.platform === "mpesa" && step.code.includes("BusinessShortCode") && !showSecrets ? (
            <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
              <span className="text-xs text-slate-400">
                STK push payload hidden. Reveal to view the sandbox example.
              </span>
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
            </div>
          ) : (
            <div className="relative group">
              <pre className="bg-slate-900 text-emerald-200 text-xs leading-relaxed rounded-xl p-4 overflow-x-auto">
                <code>{step.code}</code>
              </pre>
              <button
                onClick={() => onCopy(step.code || "", step.id)}
                className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-medium transition-all active:scale-95 opacity-0 group-hover:opacity-100"
              >
                {copied === step.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied === step.id ? "Copied" : "Copy"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}