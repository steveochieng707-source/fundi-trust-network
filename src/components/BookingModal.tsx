import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Shield, Phone, Wallet, CircleCheckBig } from "lucide-react";
import type { FundiProfile, Job } from "@/types";
import { generateMpesaCode } from "@/data/mockData";

interface BookingModalProps {
  fundi: FundiProfile | null;
  onClose: () => void;
  onBook: (job: Job) => void;
}

export default function BookingModal({ fundi, onClose, onBook }: BookingModalProps) {
  const [step, setStep] = useState<"details" | "payment">("details");
  const [jobDescription, setJobDescription] = useState("");
  const [paymentPhone, setPaymentPhone] = useState("2547");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  function handleContinue() {
    if (!fundi || !jobDescription.trim()) return;
    setStep("payment");
  }

  function handlePay() {
    if (!fundi) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
      const deposit = fundi.dailyRate * 2 * 0.5;
      const newJob: Job = {
        id: `job-${Date.now()}`,
        customerId: "customer-1",
        customerName: "Anne Wambui",
        customerPhone: "254712111111",
        fundiId: fundi.id,
        fundiName: fundi.fullName,
        skillCategory: fundi.category,
        skill: fundi.skills[0],
        description: jobDescription,
        location: "Customer Location",
        estate: fundi.estate,
        city: fundi.city,
        status: "assigned",
        budget: fundi.dailyRate * 2,
        payment: {
          id: `pay-${Date.now()}`,
          jobId: `job-${Date.now()}`,
          amount: fundi.dailyRate * 2,
          depositAmount: deposit,
          remainingAmount: fundi.dailyRate * 2 - deposit,
          status: "deposit_held",
          mpesaCode: generateMpesaCode(),
          depositDate: new Date().toISOString(),
        },
        createdAt: new Date().toISOString(),
        scheduledDate: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
        urgent: false,
      };
      onBook(newJob);
      setTimeout(() => {
        setStep("details");
        setJobDescription("");
        setDone(false);
        setPaymentPhone("2547");
        onClose();
      }, 1500);
    }, 2000);
  }

  function handleBack() {
    setStep("details");
  }

  return (
    <AnimatePresence>
      {fundi && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => { if (!processing) onClose(); }}
        >
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            {step === "details" && (
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-800">Book {fundi.fullName.split(" ")[0]}</h2>
                  <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="flex items-center gap-3 mb-5 p-3 bg-slate-50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold shrink-0">
                    {fundi.fullName.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{fundi.fullName}</p>
                    <p className="text-xs text-slate-500">{fundi.category} - KES {fundi.dailyRate.toLocaleString()}/day</p>
                  </div>
                </div>
                <div className="space-y-3 mb-5">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1.5 block">Describe the job</label>
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="What needs to be done? Be specific about the work, materials, and timeline..."
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1.5 block">Estimated days</label>
                      <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
                        {[1, 2, 3, 4, 5].map((d) => (
                          <option key={d} value={d}>{d} day{d > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 mb-1.5 block">Total estimate</label>
                      <div className="px-3 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-bold text-emerald-700">
                        KES {(fundi.dailyRate * 2).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-amber-600" />
                      <span className="text-xs font-semibold text-amber-700">Escrow Payment</span>
                    </div>
                    <p className="text-xs text-amber-600">
                      Pay 50% now (KES {(fundi.dailyRate * 2 * 0.5).toLocaleString()}). The remaining 50% is released when you approve the work.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleContinue}
                  disabled={!jobDescription.trim()}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm transition-all active:scale-[0.98]"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-800">M-Pesa Payment</h2>
                  <button onClick={handleBack} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                    <ArrowRight className="w-5 h-5 text-slate-400 rotate-180" />
                  </button>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 mb-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Fundi</span>
                    <span className="text-sm font-semibold text-slate-800">{fundi.fullName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Total job cost</span>
                    <span className="text-sm font-semibold text-slate-800">KES {(fundi.dailyRate * 2).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Deposit (50%)</span>
                    <span className="text-sm font-bold text-emerald-600">KES {(fundi.dailyRate * 2 * 0.5).toLocaleString()}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-slate-700">Balance on completion</span>
                      <span className="text-sm font-semibold text-slate-700">KES {(fundi.dailyRate * 2 * 0.5).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">M-Pesa Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      value={paymentPhone}
                      onChange={(e) => setPaymentPhone(e.target.value)}
                      placeholder="2547XXXXXXXX"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5">You will receive an STK Push prompt on this number</p>
                </div>
                <button
                  onClick={handlePay}
                  disabled={processing || paymentPhone.length < 10}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {processing ? (
                    <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing...</>
                  ) : done ? (
                    <><CircleCheckBig className="w-4 h-4" />Payment Sent!</>
                  ) : (
                    <><Wallet className="w-4 h-4" />Pay KES {(fundi.dailyRate * 2 * 0.5).toLocaleString()}</>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}