import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Wrench, Search, CircleCheck } from "lucide-react";
import type { Department } from "@/types";
import { DEPARTMENT_ICON } from "@/data/departmentsData";

interface DepartmentsTabProps {
  departments: Department[];
  onDepartmentsUpdate: (departments: Department[]) => void;
}

export default function DepartmentsTab({ departments, onDepartmentsUpdate }: DepartmentsTabProps) {
  const [activeDeptTab, setActiveDeptTab] = useState<"overview" | "management">("overview");
  const [feeQuery, setFeeQuery] = useState("");

  const filteredDepartments = departments.filter((d) =>
    d.name.toLowerCase().includes(feeQuery.toLowerCase()) ||
    d.description.toLowerCase().includes(feeQuery.toLowerCase())
  );
  const activeDeptCount = departments.filter((d) => d.active).length;
  const avgFee = departments.length
    ? Math.round(departments.reduce((s, d) => s + (d.customFeeRate ?? 0), 0) / departments.length)
    : 0;

  function handleToggleDepartment(id: string) {
    onDepartmentsUpdate(departments.map((d) => (d.id === id ? { ...d, active: !d.active } : d)));
  }

  function handleFeeChange(id: string, value: number) {
    onDepartmentsUpdate(departments.map((d) => (d.id === id ? { ...d, customFeeRate: value } : d)));
  }

  return (
    <div className="pb-10">
      {/* sub-tabs */}
      <div className="flex gap-1 bg-white rounded-2xl border border-slate-200/60 p-1.5 mb-4 max-w-xs">
        {[
          { id: "overview" as const, label: "Overview", icon: Layers },
          { id: "management" as const, label: "Manage Services", icon: Wrench },
        ].map((st) => (
          <button
            key={st.id}
            onClick={() => setActiveDeptTab(st.id)}
            className={`flex items-center gap-1.5 flex-1 justify-center px-3 py-2 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
              activeDeptTab === st.id ? "bg-emerald-600 text-white shadow-md shadow-emerald-200" : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <st.icon className="w-4 h-4" />
            {st.label}
          </button>
        ))}
      </div>

      {activeDeptTab === "overview" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Departments", value: departments.length, color: "bg-emerald-50 text-emerald-600" },
              { label: "Active Services", value: activeDeptCount, color: "bg-amber-50 text-amber-600" },
              { label: "Avg Commission", value: `${avgFee}%`, color: "bg-slate-50 text-slate-700" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.25, ease: "easeOut" }}
                className="bg-white rounded-2xl border border-slate-200/60 p-4"
              >
                <div className={`w-8 h-8 rounded-lg ${s.color} flex items-center justify-center mb-2`}>
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-lg font-bold text-slate-800">{s.value}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {departments.map((d) => {
              const Icon = DEPARTMENT_ICON[d.name] || Wrench;
              return (
                <div key={d.id} className="bg-white rounded-2xl border border-slate-200/60 p-4 flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${d.active ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-semibold text-slate-800 truncate">{d.name}</p>
                      {d.active ? (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-medium">Live</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-400 text-[10px] font-medium">Disabled</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{d.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={feeQuery}
              onChange={(e) => setFeeQuery(e.target.value)}
              placeholder="Search departments..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>

          {filteredDepartments.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8 bg-white rounded-2xl border border-slate-200/60">
              No departments match "{feeQuery}"
            </p>
          ) : (
            <div className="space-y-2">
              {filteredDepartments.map((d) => {
                const Icon = DEPARTMENT_ICON[d.name] || Wrench;
                return (
                  <div key={d.id} className="bg-white rounded-2xl border border-slate-200/60 p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${d.active ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-800">{d.name}</p>
                        <p className="text-xs text-slate-400 line-clamp-1">{d.description}</p>
                      </div>
                      <button
                        onClick={() => handleToggleDepartment(d.id)}
                        className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${d.active ? "bg-emerald-600" : "bg-slate-300"}`}
                      >
                        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${d.active ? "left-[18px]" : "left-0.5"}`} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <label className="text-xs text-slate-500 flex-1">Service commission</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={d.customFeeRate ?? 0}
                          onChange={(e) => handleFeeChange(d.id, Number(e.target.value))}
                          className="w-20 px-2 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                        />
                        <span className="text-sm text-slate-400">%</span>
                        <CircleCheck className="w-4 h-4 text-emerald-500" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}