import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, Bell, Menu, X, Users, Wrench, Shield, ChevronDown, LogOut, Rocket } from "lucide-react";
import type { UserRole, Estate } from "@/types";
import { ESTATES } from "@/data/mockData";

interface NavbarProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  selectedEstate: string;
  onEstateChange: (estate: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeJobsCount: number;
  onOpenDeploy?: () => void;
  deployOpen?: boolean;
}

export default function Navbar({
  role,
  onRoleChange,
  selectedEstate,
  onEstateChange,
  searchQuery,
  onSearchChange,
  activeJobsCount,
  onOpenDeploy,
  deployOpen,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const roles: { value: UserRole; label: string; icon: typeof Users }[] = [
    { value: "customer", label: "Customer", icon: Users },
    { value: "fundi", label: "Fundi / TVET Student", icon: Wrench },
    { value: "admin", label: "Mtaani Admin", icon: Shield },
  ];

  const currentRole = roles.find((r) => r.value === role)!;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-slate-900 leading-none">Mtaani</span>
              <span className="font-bold text-lg text-emerald-600 leading-none">Skills</span>
            </div>
          </div>

          {/* Search + Estate - Desktop */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-xl mx-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search fundi, skill, or service..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all"
              />
            </div>
            <div className="relative">
              <select
                value={selectedEstate}
                onChange={(e) => onEstateChange(e.target.value)}
                className="appearance-none pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all cursor-pointer"
              >
                <option value="all">All Estates</option>
                {ESTATES.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}, {e.city}
                  </option>
                ))}
              </select>
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Deploy Online launcher */}
            {onOpenDeploy && (
              <button
                onClick={onOpenDeploy}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
                  deployOpen
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                <Rocket className="w-4 h-4" />
                <span className="hidden lg:block">Deploy Online</span>
              </button>
            )}

            {/* Active Jobs Bell */}
            {activeJobsCount > 0 && (
              <button className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-colors hidden sm:block">
                <Bell className="w-5 h-5 text-slate-600" />
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                  {activeJobsCount}
                </span>
              </button>
            )}

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/50 transition-colors"
              >
                <currentRole.icon className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-medium text-emerald-700 hidden sm:block">{currentRole.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-emerald-500" />
              </button>
              <AnimatePresence>
                {roleDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: "easeInOut" }}
                    className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden"
                  >
                    <div className="p-1.5">
                      {roles.map((r) => (
                        <button
                          key={r.value}
                          onClick={() => {
                            onRoleChange(r.value);
                            setRoleDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                            role === r.value
                              ? "bg-emerald-50 text-emerald-700 font-medium"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <r.icon className="w-4 h-4" />
                          {r.label}
                          {role === r.value && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 p-1.5">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:bg-slate-50 transition-colors">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-slate-600" /> : <Menu className="w-5 h-5 text-slate-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden border-t border-slate-100 bg-white overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search fundi, skill..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div className="relative">
                <select
                  value={selectedEstate}
                  onChange={(e) => onEstateChange(e.target.value)}
                  className="w-full appearance-none pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer"
                >
                  <option value="all">All Estates</option>
                  {ESTATES.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}, {e.city}
                    </option>
                  ))}
                </select>
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}