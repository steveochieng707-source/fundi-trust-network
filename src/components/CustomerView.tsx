import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Wrench, BadgeCheck, CircleCheckBig, ArrowRight, Clock, Shield, Sparkles, Users, BriefcaseBusiness } from "lucide-react";
import type { FundiProfile, Review, Job } from "@/types";
import { FUNDIS, SKILL_CATEGORIES, SAMPLE_REVIEWS } from "@/data/mockData";
import FundiDetailModal from "./FundiDetailModal";
import BookingModal from "./BookingModal";

interface CustomerViewProps {
  onNewJob: (job: Job) => void;
}

export default function CustomerView({ onNewJob }: CustomerViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedEstate, setSelectedEstate] = useState("all");
  const [selectedFundi, setSelectedFundi] = useState<FundiProfile | null>(null);
  const [bookingFundi, setBookingFundi] = useState<FundiProfile | null>(null);

  const categories = ["all", ...SKILL_CATEGORIES.map((c) => c.name)];

  const filteredFundis = FUNDIS.filter((f) => {
    const matchesSearch =
      f.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      f.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || f.category === selectedCategory;
    const matchesEstate = selectedEstate === "all" || f.estate === selectedEstate;
    return matchesSearch && matchesCategory && matchesEstate;
  });

  const getFundiReviews = (fundiId: string): Review[] =>
    SAMPLE_REVIEWS.filter((r) => r.fundiId === fundiId);

  function handleBook(fundi: FundiProfile) {
    setBookingFundi(fundi);
  }

  function handleJobCreated(job: Job) {
    onNewJob(job);
    setBookingFundi(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.12)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.2)_0%,_transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-white/15 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-100 border border-white/10">
                Kenya's Trusted Fundi Marketplace
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Book a trusted <span className="text-emerald-300">Fundi</span>,<br />
              support a <span className="text-emerald-300">TVET student</span>
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/80 leading-relaxed mb-8 max-w-lg">
              Verified artisans from Kenya's top TVET institutions. Secure escrow payments. 
              Transparent reviews. Your neighbourhood, your fundi.
            </p>

            {/* Search Bar */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/10">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-300" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search fundi, skill, or service..."
                    className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl text-sm text-white placeholder:text-emerald-200/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 transition-all"
                  />
                </div>
                <select
                  value={selectedEstate}
                  onChange={(e) => setSelectedEstate(e.target.value)}
                  className="px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/40 cursor-pointer appearance-none"
                >
                  <option value="all" className="text-slate-800">All Locations</option>
                  {["Nairobi", "Mombasa", "Nakuru"].map((city) => (
                    <option key={city} value={city} className="text-slate-800">{city}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap gap-4 sm:gap-6 mt-8">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-300" />
                <span className="text-xs text-emerald-100/70">Escrow Protected</span>
              </div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-300" />
                <span className="text-xs text-emerald-100/70">TVET Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span className="text-xs text-emerald-100/70">M-Pesa Payments</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-3">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {cat === "all" ? "All Skills" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fundi Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {filteredFundis.length === 0
              ? "No fundis found"
              : `${filteredFundis.length} Fundi${filteredFundis.length > 1 ? "s" : ""} available`}
          </h2>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <MapPin className="w-3 h-3" />
            <span>Nearest to you</span>
          </div>
        </div>

        {filteredFundis.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">No fundis match your search</p>
            <p className="text-sm text-slate-400 mt-1">Try a different category or location</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFundis.map((fundi, i) => (
              <motion.button
                key={fundi.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: "easeOut" }}
                onClick={() => setSelectedFundi(fundi)}
                className="text-left bg-white rounded-2xl border border-slate-200/60 p-5 hover:shadow-lg hover:border-emerald-200/60 transition-all active:scale-[0.98] group"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-700 font-bold shrink-0">
                    {fundi.fullName.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-slate-800 text-sm truncate">{fundi.fullName}</span>
                      {fundi.isVerified && <BadgeCheck className="w-4 h-4 text-emerald-500 shrink-0" />}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{fundi.estate}</span>
                    </div>
                  </div>
                  {fundi.featured && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full text-[10px] font-semibold shrink-0">
                      <Sparkles className="w-3 h-3" />Featured
                    </span>
                  )}
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {fundi.skills.slice(0, 3).map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-[10px] font-medium">{s}</span>
                  ))}
                  {fundi.skills.length > 3 && (
                    <span className="px-2 py-0.5 text-slate-400 text-[10px]">+{fundi.skills.length - 3}</span>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-slate-700">{fundi.rating}</span>
                    <span className="text-xs text-slate-400">({fundi.reviewCount})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-emerald-600">KES {fundi.dailyRate.toLocaleString()}</span>
                    <span className="text-xs text-slate-400">/day</span>
                  </div>
                </div>

                {/* TVET Badge */}
                {fundi.tvetCertificate && (
                  <div className="mt-3 flex items-center gap-1.5 bg-emerald-50 rounded-lg px-2.5 py-1.5">
                    <CircleCheckBig className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[10px] font-medium text-emerald-600">
                      {fundi.tvetCertificate.institution} &middot; {fundi.tvetCertificate.level}
                    </span>
                  </div>
                )}

                {/* Availability */}
                <div className="mt-3 flex items-center justify-between">
                  <span className={`flex items-center gap-1.5 text-xs font-medium ${
                    fundi.availability === "available" ? "text-emerald-600" :
                    fundi.availability === "busy" ? "text-amber-600" : "text-red-500"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      fundi.availability === "available" ? "bg-emerald-500" :
                      fundi.availability === "busy" ? "bg-amber-400" : "bg-red-400"
                    }`} />
                    {fundi.availability === "available" ? "Available now" :
                     fundi.availability === "busy" ? "Currently busy" : "Unavailable"}
                  </span>
                  <span className="text-xs text-slate-400">{fundi.jobsCompleted} jobs</span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-slate-50/80 border-t border-slate-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-slate-800 text-center mb-8">How It Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Search, title: "Find a Fundi", desc: "Search by skill, location, or name. Browse verified TVET profiles with real reviews." },
              { icon: Shield, title: "Book with Escrow", desc: "Pay 50% deposit via M-Pesa. The rest is released when you approve the work done." },
              { icon: Star, title: "Rate & Review", desc: "Share your experience. Help the community find trusted fundis in your estate." },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200/60 p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                  <step.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <FundiDetailModal
        fundi={selectedFundi}
        reviews={selectedFundi ? getFundiReviews(selectedFundi.id) : []}
        onClose={() => setSelectedFundi(null)}
        onBook={handleBook}
      />
      <BookingModal
        fundi={bookingFundi}
        onClose={() => setBookingFundi(null)}
        onBook={handleJobCreated}
      />
    </div>
  );
}