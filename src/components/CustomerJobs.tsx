import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Clock, Wallet, ThumbsUp, TriangleAlert, BriefcaseBusiness } from "lucide-react";
import type { Job } from "@/types";
import RatingModal from "./RatingModal";

interface CustomerJobsProps {
  jobs: Job[];
  onJobUpdate: (jobs: Job[]) => void;
  onAddReview: (fundiId: string, rating: number, comment: string) => void;
}

export default function CustomerJobs({ jobs, onJobUpdate, onAddReview }: CustomerJobsProps) {
  const [ratingJob, setRatingJob] = useState<{ jobId: string; fundiId: string } | null>(null);
  const myJobs = jobs.filter((j) => j.customerId === "customer-1");
  const activeJobs = myJobs.filter((j) => j.status !== "completed" && j.status !== "cancelled");
  const completedJobs = myJobs.filter((j) => j.status === "completed" && !j.customerRating);

  function handleReleasePayment(job: Job) {
    const updated = jobs.map((j) => {
      if (j.id === job.id) {
        return {
          ...j,
          status: "completed" as const,
          payment: { ...j.payment, status: "released" as const, remainingAmount: 0, releaseDate: new Date().toISOString() },
          completedDate: new Date().toISOString(),
        };
      }
      return j;
    });
    onJobUpdate(updated);
    setRatingJob({ jobId: job.id, fundiId: job.fundiId });
  }

  function handleOpenDispute(job: Job) {
    onJobUpdate(jobs.map((j) => (j.id === job.id ? { ...j, status: "disputed" as const } : j)));
  }

  function handleRatingSubmit(rating: number, comment: string) {
    if (ratingJob) {
      onAddReview(ratingJob.fundiId, rating, comment);
      setRatingJob(null);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-slate-800">My Active Jobs</h2>

      {myJobs.length === 0 ? (
        <div className="text-center py-16">
          <Clock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 text-sm">No jobs yet. Find a fundi to get started.</p>
        </div>
      ) : (
        myJobs.map((job) => (
          <motion.div key={job.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/60 p-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-slate-800">{job.fundiName}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    job.status === "in_progress" ? "bg-blue-50 text-blue-600" :
                    job.status === "assigned" ? "bg-amber-50 text-amber-600" :
                    job.status === "completed" ? "bg-emerald-50 text-emerald-600" :
                    job.status === "disputed" ? "bg-red-50 text-red-600" : "bg-slate-50 text-slate-600"
                  }`}>
                    {job.status.replace("_", " ")}
                  </span>
                  {job.urgent && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-600 rounded-full text-[10px] font-semibold">
                      <TriangleAlert className="w-3 h-3" />Urgent
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mb-1">{job.description}</p>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>KES {job.budget.toLocaleString()}</span>
                  <span>{job.estate}</span>
                  <span>Scheduled: {job.scheduledDate}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                  <div className="flex-1 max-w-xs">
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${
                        job.payment.status === "released" ? "bg-emerald-500 w-full" :
                        job.payment.status === "deposit_held" ? "bg-amber-400 w-1/2" : "bg-slate-200 w-0"
                      }`} />
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {job.payment.status === "released" ? "Paid in full" :
                     job.payment.status === "deposit_held" ? `KES ${job.payment.depositAmount.toLocaleString()} held` : "Pending"}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 sm:flex-col">
                {job.status === "in_progress" && !job.customerRating && (
                  <>
                    <button onClick={() => handleReleasePayment(job)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-all active:scale-[0.98]">
                      <ThumbsUp className="w-4 h-4" />Release Payment
                    </button>
                    <button onClick={() => handleOpenDispute(job)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-medium hover:bg-red-100 transition-all">
                      <TriangleAlert className="w-3.5 h-3.5" />Dispute
                    </button>
                  </>
                )}
                {job.status === "completed" && !job.customerRating && (
                  <button onClick={() => setRatingJob({ jobId: job.id, fundiId: job.fundiId })}
                    className="flex items-center gap-1.5 px-4 py-2 bg-amber-50 text-amber-600 rounded-xl text-sm font-medium hover:bg-amber-100 transition-all">
                    <Star className="w-4 h-4" />Rate Fundi
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))
      )}

      {completedJobs.length > 0 && (
        <>
          <h3 className="text-sm font-semibold text-slate-500 mt-6 mb-3">Rate Your Completed Jobs</h3>
          {completedJobs.map((job) => (
            <div key={job.id} className="bg-amber-50/50 rounded-2xl border border-amber-200/60 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-slate-700">{job.fundiName}</span>
                  <p className="text-xs text-slate-500 mt-0.5">{job.description}</p>
                </div>
                <button onClick={() => setRatingJob({ jobId: job.id, fundiId: job.fundiId })}
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-all">
                  <Star className="w-4 h-4" />Rate
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      <RatingModal
        open={ratingJob !== null}
        onClose={() => setRatingJob(null)}
        onSubmit={handleRatingSubmit}
      />
    </div>
  );
}