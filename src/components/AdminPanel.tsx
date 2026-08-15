import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, CircleCheck, CircleX, Wallet, TrendingUp, Users, TriangleAlert, BadgeCheck, BookOpen, CircleCheckBig, Search, ArrowRight, Calendar, Layers } from "lucide-react";
import type { FundiProfile, Job, RevenueEntry, Department } from "@/types";
import { FUNDIS, REVENUE_DATA } from "@/data/mockData";
import DepartmentsTab from "./DepartmentsTab";

interface AdminPanelProps {
  jobs: Job[];
  onJobUpdate: (jobs: Job[]) => void;
  pendingVerifications: FundiProfile[];
  onVerifyFundi: (fundiId: string) => void;
  onRejectFundi: (fundiId: string) => void;
  departments: Department[];
  onDepartmentsUpdate: (departments: Department[]) => void;
}

export default function AdminPanel({
  jobs,
  onJobUpdate,
  pendingVerifications,
  onVerifyFundi,
  onRejectFundi,
  departments,
  onDepartmentsUpdate,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<"verifications" | "jobs" | "revenue" | "departments">("verifications");
  const [searchQuery, setSearchQuery] = useState("");
  const [feeQuery, setFeeQuery] = useState("");

  const activeJobs = jobs.filter((j) => j.status === "in_progress" || j.status === "assigned");
  const disputedJobs = jobs.filter((j) => j.status === "disputed");
  const completedJobs = jobs.filter((j) => j.status === "completed");

  const totalCommission = REVENUE_DATA.filter((r) => r.type === "commission").reduce((s, r) => s + r.amount, 0);
  const totalRevenue = REVENUE_DATA.reduce((s, r) => s + r.amount, 0);

  const filteredPending = pendingVerifications.filter((f) =>
    f.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.tvetCertificate?.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.tvetCertificate?.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleResolveDispute(job: Job, resolution: "released" | "refunded") {
    onJobUpdate(
      jobs.map((j) =>
        j.id === job.id
          ? {
              ...j,
              status: "completed" as const,
              payment: {
                ...j.payment,
                status: resolution as "released" | "refunded",
                remainingAmount: resolution === "released" ? 0 : j.payment.remainingAmount,
                releaseDate: new Date().toISOString(),
              },
              completedDate: new Date().toISOString(),
            }
          : j
      )
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Mtaani Admin</h1>
              <p className="text-xs text-slate-400">Fundi verification & marketplace management</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-5 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Pending Verifications", value: pendingVerifications.length, icon: BadgeCheck, color: "bg-amber-50 text-amber-600" },
            { label: "Active Jobs", value: activeJobs.length, icon: Users, color: "bg-blue-50 text-blue-600" },
            { label: "Disputes", value: disputedJobs.length, icon: TriangleAlert, color: "bg-red-50 text-red-600" },
            { label: "Total Revenue", value: `KES ${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border border-slate-200/60 p-4"
            >
              <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div className="text-lg font-bold text-slate-800">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6">
          {[
            { id: "verifications" as const, label: "Verifications", icon: BadgeCheck },
            { id: "jobs" as const, label: "Jobs & Disputes", icon: Users },
            { id: "revenue" as const, label: "Revenue", icon: Wallet },
            { id: "departments" as const, label: "Departments", icon: Layers },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:block">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Verifications Tab */}
        {activeTab === "verifications" && (
          <div className="pb-10">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fundi, institution, or certificate..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>

            {filteredPending.length === 0 ? (
              <div className="text-center py-20">
                <BadgeCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">
                  {pendingVerifications.length === 0 ? "All fundis verified!" : "No matching fundis"}
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  {pendingVerifications.length === 0
                    ? "No pending verifications"
                    : "Try a different search"}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPending.map((fundi) => (
                  <motion.div
                    key={fundi.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-200/60 p-5"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-700 font-bold shrink-0">
                          {fundi.fullName.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-slate-800 text-sm">{fundi.fullName}</span>
                            <span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-semibold">Pending</span>
                          </div>
                          <p className="text-xs text-slate-400">{fundi.category} &middot; {fundi.estate}</p>
                        </div>
                      </div>

                      <div className="flex-1 bg-amber-50/50 rounded-xl p-3 border border-amber-100/50">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                          <span className="text-xs font-semibold text-amber-700">TVET Certificate</span>
                        </div>
                        {fundi.tvetCertificate && (
                          <div className="text-[11px] text-slate-600 space-y-0.5">
                            <p>{fundi.tvetCertificate.institution}</p>
                            <p className="text-slate-400">{fundi.tvetCertificate.certificateNumber}</p>
                            <p>{fundi.tvetCertificate.level} &middot; {fundi.tvetCertificate.graduationYear}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => onVerifyFundi(fundi.id)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all active:scale-[0.98]"
                        >
                          <CircleCheck className="w-4 h-4" />Verify
                        </button>
                        <button
                          onClick={() => onRejectFundi(fundi.id)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-all"
                        >
                          <CircleX className="w-3.5 h-3.5" />Reject
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === "jobs" && (
          <div className="pb-10">
            <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
              <TriangleAlert className="w-4 h-4 text-red-500" />Disputed Jobs ({disputedJobs.length})
            </h3>
            {disputedJobs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/60 p-6 text-center">
                <TriangleAlert className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">No disputes to resolve</p>
              </div>
            ) : (
              <div className="space-y-3 mb-8">
                {disputedJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-red-100 p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-800">{job.customerName} vs {job.fundiName}</span>
                          <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded-full text-[10px] font-semibold">Disputed</span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1">{job.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span>KES {job.budget.toLocaleString()}</span>
                          <span>Deposit held: KES {job.payment.depositAmount.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleResolveDispute(job, "released")}
                          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all active:scale-[0.98]"
                        >
                          <CircleCheck className="w-4 h-4" />Release to Fundi
                        </button>
                        <button
                          onClick={() => handleResolveDispute(job, "refunded")}
                          className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-all"
                        >
                          <CircleX className="w-3.5 h-3.5" />Refund Customer
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2 mt-6">
              <Users className="w-4 h-4" />Active Jobs ({activeJobs.length})
            </h3>
            {activeJobs.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-8">No active jobs</p>
            ) : (
              <div className="space-y-2">
                {activeJobs.map((job) => (
                  <div key={job.id} className="bg-white rounded-xl border border-slate-200/60 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-700">{job.fundiName}</span>
                        <span className="text-xs text-slate-400 ml-2">&middot; {job.customerName}</span>
                        <p className="text-xs text-slate-400 mt-0.5">{job.description.slice(0, 50)}...</p>
                      </div>
                      <span className="text-xs font-medium text-slate-500">KES {job.budget.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Revenue Tab */}
        {activeTab === "revenue" && (
          <div className="pb-10">
            <div className="bg-white rounded-2xl border border-slate-200/60 p-6 mb-4">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Revenue Overview</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-50 rounded-xl p-4">
                  <p className="text-xs text-emerald-600 font-medium">Total Revenue</p>
                  <p className="text-2xl font-bold text-emerald-700">KES {totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-blue-600 font-medium">Commission</p>
                  <p className="text-2xl font-bold text-blue-700">KES {totalCommission.toLocaleString()}</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4">
                  <p className="text-xs text-purple-600 font-medium">Featured & Boosts</p>
                  <p className="text-2xl font-bold text-purple-700">KES {(totalRevenue - totalCommission).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Revenue History</h3>
              {REVENUE_DATA.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No revenue entries yet</p>
              ) : (
                <div className="space-y-2">
                  {REVENUE_DATA.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          entry.type === "commission" ? "bg-blue-400" :
                          entry.type === "featured" ? "bg-purple-400" : "bg-amber-400"
                        }`} />
                        <div>
                          <p className="text-sm text-slate-700">{entry.description}</p>
                          <p className="text-xs text-slate-400">{entry.date}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-semibold ${
                        entry.type === "commission" ? "text-blue-600" :
                        entry.type === "featured" ? "text-purple-600" : "text-amber-600"
                      }`}>
                        KES {entry.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "departments" && (
          <DepartmentsTab
            departments={departments}
            onDepartmentsUpdate={onDepartmentsUpdate}
          />
        )}
      </div>
    </div>
  );
}