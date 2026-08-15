import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Wallet, Star, MapPin, BadgeCheck, CircleCheckBig, BookOpen, BriefcaseBusiness, TriangleAlert, CircleCheck, CircleX, TrendingUp, Calendar } from "lucide-react";
import type { FundiProfile, Job } from "@/types";
import { FUNDIS, SAMPLE_REVIEWS } from "@/data/mockData";

interface FundiDashboardProps {
  jobs: Job[];
  onJobUpdate: (jobs: Job[]) => void;
}

export default function FundiDashboard({ jobs, onJobUpdate }: FundiDashboardProps) {
  const fundiProfile = FUNDIS[0]; // Current logged-in fundi (James Kiprop)
  const [activeTab, setActiveTab] = useState<"jobs" | "earnings" | "profile">("jobs");

  const myJobs = jobs.filter((j) => j.fundiId === fundiProfile.id);
  const pendingJobs = myJobs.filter((j) => j.status === "open" || j.status === "assigned");
  const activeJobs = myJobs.filter((j) => j.status === "in_progress");
  const completedJobs = myJobs.filter((j) => j.status === "completed");
  const disputedJobs = myJobs.filter((j) => j.status === "disputed");

  const totalEarnings = completedJobs.reduce((sum, j) => sum + j.budget, 0);
  const pendingEarnings = activeJobs.reduce((sum, j) => sum + j.payment.remainingAmount, 0);
  const thisWeekEarnings = completedJobs
    .filter((j) => {
      const d = new Date(j.completedDate || "");
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return d >= weekAgo;
    })
    .reduce((sum, j) => sum + j.budget, 0);

  function handleAcceptJob(job: Job) {
    onJobUpdate(jobs.map((j) => (j.id === job.id ? { ...j, status: "assigned" as const } : j)));
  }

  function handleStartJob(job: Job) {
    onJobUpdate(jobs.map((j) => (j.id === job.id ? { ...j, status: "in_progress" as const } : j)));
  }

  function handleMarkComplete(job: Job) {
    onJobUpdate(
      jobs.map((j) =>
        j.id === job.id
          ? { ...j, status: "completed" as const, completedDate: new Date().toISOString() }
          : j
      )
    );
  }

  const fundiReviews = SAMPLE_REVIEWS.filter((r) => r.fundiId === fundiProfile.id);

  return (
    <div className="min-h-screen bg-slate-50/60">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xl border-2 border-white/20 shrink-0">
              {fundiProfile.fullName.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{fundiProfile.fullName}</h1>
                {fundiProfile.isVerified && <BadgeCheck className="w-5 h-5 text-emerald-300" />}
              </div>
              <div className="flex items-center gap-1 text-sm text-emerald-100/70 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                {fundiProfile.estate}, {fundiProfile.city}
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-semibold">{fundiProfile.rating}</span>
                  <span className="text-xs text-emerald-100/60">({fundiProfile.reviewCount})</span>
                </div>
                <span className="text-xs text-emerald-100/60">|</span>
                <span className="text-xs text-emerald-100/70">{fundiProfile.jobsCompleted} jobs done</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">KES {fundiProfile.dailyRate.toLocaleString()}</div>
              <div className="text-xs text-emerald-100/60">per day</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-5 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Active Jobs", value: activeJobs.length, icon: BriefcaseBusiness, color: "bg-blue-50 text-blue-600" },
            { label: "Pending", value: pendingJobs.length, icon: Clock, color: "bg-amber-50 text-amber-600" },
            { label: "This Week", value: `KES ${thisWeekEarnings.toLocaleString()}`, icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
            { label: "Total Earned", value: `KES ${totalEarnings.toLocaleString()}`, icon: Wallet, color: "bg-purple-50 text-purple-600" },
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6">
          {[
            { id: "jobs" as const, label: "Jobs", icon: BriefcaseBusiness },
            { id: "earnings" as const, label: "Earnings", icon: Wallet },
            { id: "profile" as const, label: "Profile", icon: BadgeCheck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-emerald-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:block">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Jobs Tab */}
        {activeTab === "jobs" && (
          <div className="space-y-4 pb-10">
            {/* Pending Jobs */}
            {pendingJobs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />Pending Jobs ({pendingJobs.length})
                </h3>
                {pendingJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-200/60 p-5 mb-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-800">{job.customerName}</span>
                          <span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-semibold">
                            {job.status}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1">{job.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span>KES {job.budget.toLocaleString()}</span>
                          <span>{job.estate}</span>
                          <span>{job.scheduledDate}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {job.status === "open" && (
                          <button
                            onClick={() => handleAcceptJob(job)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all active:scale-[0.98]"
                          >
                            <CircleCheck className="w-4 h-4" />Accept
                          </button>
                        )}
                        {job.status === "assigned" && (
                          <button
                            onClick={() => handleStartJob(job)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all active:scale-[0.98]"
                          >
                            <TriangleAlert className="w-4 h-4" />Start Job
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Active Jobs */}
            {activeJobs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
                  <BriefcaseBusiness className="w-4 h-4" />Active Jobs ({activeJobs.length})
                </h3>
                {activeJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-slate-200/60 p-5 mb-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-slate-800">{job.customerName}</span>
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-semibold">In Progress</span>
                        </div>
                        <p className="text-sm text-slate-600 mb-1">{job.description}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span>KES {job.budget.toLocaleString()}</span>
                          <span>Deposit: KES {job.payment.depositAmount.toLocaleString()}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleMarkComplete(job)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all active:scale-[0.98]"
                      >
                        <CircleCheck className="w-4 h-4" />Mark Complete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Completed Jobs */}
            {completedJobs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2 mt-6">
                  <CircleCheck className="w-4 h-4" />Completed ({completedJobs.length})
                </h3>
                {completedJobs.map((job) => (
                  <div key={job.id} className="bg-white rounded-2xl border border-emerald-100/60 p-4 mb-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-slate-700">{job.customerName}</span>
                        <p className="text-xs text-slate-400 mt-0.5">{job.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-emerald-600">KES {job.budget.toLocaleString()}</span>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-xs text-slate-500">{job.customerRating || "—"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Disputed Jobs */}
            {disputedJobs.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-red-500 mb-3 flex items-center gap-2 mt-6">
                  <TriangleAlert className="w-4 h-4" />Disputed ({disputedJobs.length})
                </h3>
                {disputedJobs.map((job) => (
                  <div key={job.id} className="bg-red-50 rounded-2xl border border-red-100 p-4 mb-2">
                    <p className="text-sm font-medium text-slate-700">{job.customerName}</p>
                    <p className="text-xs text-slate-500 mt-1">{job.description}</p>
                    <p className="text-xs text-red-500 mt-2">Awaiting admin resolution</p>
                  </div>
                ))}
              </div>
            )}

            {myJobs.length === 0 && (
              <div className="text-center py-20">
                <BriefcaseBusiness className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No jobs yet</p>
                <p className="text-sm text-slate-400 mt-1">Your assigned jobs will appear here</p>
              </div>
            )}
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === "earnings" && (
          <div className="pb-10">
            <div className="bg-white rounded-2xl border border-slate-200/60 p-6 mb-4">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Earnings Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-50 rounded-xl p-4">
                  <p className="text-xs text-emerald-600 font-medium">Total Earned</p>
                  <p className="text-2xl font-bold text-emerald-700">KES {totalEarnings.toLocaleString()}</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4">
                  <p className="text-xs text-amber-600 font-medium">Pending Release</p>
                  <p className="text-2xl font-bold text-amber-700">KES {pendingEarnings.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Completed Jobs</h3>
              {completedJobs.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No completed jobs yet</p>
              ) : (
                <div className="space-y-3">
                  {completedJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-400" />
                        <div>
                          <p className="text-sm text-slate-700">{job.customerName}</p>
                          <p className="text-xs text-slate-400">{job.description.slice(0, 40)}...</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-emerald-600">KES {job.budget.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="pb-10">
            <div className="bg-white rounded-2xl border border-slate-200/60 p-6 mb-4">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">TVET Certificate</h3>
              {fundiProfile.tvetCertificate && (
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-semibold text-emerald-800">{fundiProfile.tvetCertificate.institution}</span>
                    {fundiProfile.isVerified && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500 text-white rounded-full text-[10px] font-semibold">
                        <CircleCheckBig className="w-3 h-3" />Verified
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>Certificate: {fundiProfile.tvetCertificate.certificateNumber}</p>
                    <p>{fundiProfile.tvetCertificate.level} &middot; Class of {fundiProfile.tvetCertificate.graduationYear}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/60 p-6 mb-4">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Skills & Pricing</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {fundiProfile.skills.map((s) => (
                  <span key={s} className="px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-medium">{s}</span>
                ))}
              </div>
              <div className="text-sm">
                <span className="text-slate-400">Daily Rate: </span>
                <span className="font-bold text-emerald-600">KES {fundiProfile.dailyRate.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/60 p-6">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">Reviews ({fundiReviews.length})</h3>
              {fundiReviews.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No reviews yet</p>
              ) : (
                <div className="space-y-3">
                  {fundiReviews.map((review) => (
                    <div key={review.id} className="bg-slate-50 rounded-xl p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-slate-700">{review.customerName}</span>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}