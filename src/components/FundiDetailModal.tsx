import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Star, BadgeCheck, BookOpen, BriefcaseBusiness, CircleCheckBig } from "lucide-react";
import type { FundiProfile, Review } from "@/types";

interface FundiDetailModalProps {
  fundi: FundiProfile | null;
  reviews: Review[];
  onClose: () => void;
  onBook: (fundi: FundiProfile) => void;
}

export default function FundiDetailModal({ fundi, reviews, onClose, onBook }: FundiDetailModalProps) {
  return (
    <AnimatePresence>
      {fundi && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-800">Fundi Profile</h2>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              {/* Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-xl shrink-0">
                  {fundi.fullName.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-slate-900">{fundi.fullName}</h3>
                    {fundi.isVerified && <BadgeCheck className="w-5 h-5 text-emerald-500" />}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-slate-500 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {fundi.estate}, {fundi.city}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold">{fundi.rating}</span>
                    <span className="text-xs text-slate-400">({fundi.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">{fundi.bio}</p>

              {/* TVET Certificate */}
              {fundi.tvetCertificate && (
                <div className="bg-emerald-50 rounded-xl p-4 mb-5 border border-emerald-100">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-semibold text-emerald-800">TVET Verification</span>
                    {fundi.isVerified ? (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500 text-white rounded-full text-[10px] font-semibold">
                        <CircleCheckBig className="w-3 h-3" />
                        Verified
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-amber-500 text-white rounded-full text-[10px] font-semibold">Pending</span>
                    )}
                  </div>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p><span className="text-slate-400">Institution:</span> {fundi.tvetCertificate.institution}</p>
                    <p><span className="text-slate-400">Certificate:</span> {fundi.tvetCertificate.certificateNumber}</p>
                    <p>
                      <span className="text-slate-400">Level:</span> {fundi.tvetCertificate.level}
                      <span className="mx-2 text-slate-300">|</span>
                      <span className="text-slate-400">Year:</span> {fundi.tvetCertificate.graduationYear}
                    </p>
                  </div>
                </div>
              )}

              {/* Skills & Rate */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Skills</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {fundi.skills.map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg text-[11px] font-medium">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Rate</span>
                  <div className="mt-2">
                    <span className="text-xl font-bold text-emerald-600">KES {fundi.dailyRate.toLocaleString()}</span>
                    <span className="text-sm text-slate-400">/day</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <BriefcaseBusiness className="w-3 h-3" />
                    {fundi.jobsCompleted} jobs completed
                  </div>
                </div>
              </div>

              {/* Reviews */}
              <div className="mb-5">
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2 block">Reviews</span>
                <div className="space-y-3 max-h-40 overflow-y-auto">
                  {reviews.length === 0 ? (
                    <p className="text-xs text-slate-400">No reviews yet</p>
                  ) : (
                    reviews.map((review) => (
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
                    ))
                  )}
                </div>
              </div>

              <button
                onClick={() => { onBook(fundi); onClose(); }}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-all active:scale-[0.98]"
              >
                Book {fundi.fullName.split(" ")[0]}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}