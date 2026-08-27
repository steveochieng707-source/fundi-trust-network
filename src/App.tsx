import { useState, useCallback } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./components/Navbar";
import CustomerView from "./components/CustomerView";
import CustomerJobs from "./components/CustomerJobs";
import FundiDashboard from "./components/FundiDashboard";
import AdminPanel from "./components/AdminPanel";
import DeploymentGuide from "./components/DeploymentGuide";
import { getInitialState } from "./data/mockData";
import { DEPARTMENTS } from "./data/departmentsData";
import type { UserRole, Job, FundiProfile, Department } from "./types";

export default function App() {
  const [state, setState] = useState(getInitialState);
  const [role, setRole] = useState<UserRole>("customer");
  const [selectedEstate, setSelectedEstate] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"browse" | "myjobs">("browse");
  const [deployOpen, setDeployOpen] = useState(false);
  const [departments, setDepartments] = useState<Department[]>(DEPARTMENTS);

  const handleRoleChange = useCallback((newRole: UserRole) => {
    setRole(newRole);
    setView("browse");
  }, []);

  const handleJobUpdate = useCallback((jobs: Job[]) => {
    setState((prev) => ({ ...prev, jobs }));
  }, []);

  const handleNewJob = useCallback((job: Job) => {
    setState((prev) => ({ ...prev, jobs: [...prev.jobs, job] }));
  }, []);

  const handleAddReview = useCallback(
    (fundiId: string, rating: number, comment: string) => {
      setState((prev) => ({
        ...prev,
        reviews: [
          ...prev.reviews,
          {
            id: `rev-${Date.now()}`,
            jobId: "",
            fundiId,
            customerName: state.user.fullName,
            rating,
            comment,
            date: new Date().toISOString().split("T")[0],
          },
        ],
        jobs: prev.jobs.map((j) =>
          j.fundiId === fundiId && j.customerId === state.user.id
            ? { ...j, customerRating: rating, customerReview: comment }
            : j
        ),
      }));
    },
    [state.user.id, state.user.fullName]
  );

  const handleVerifyFundi = useCallback((fundiId: string) => {
    setState((prev) => ({
      ...prev,
      fundis: prev.fundis.map((f) =>
        f.id === fundiId
          ? {
              ...f,
              isVerified: true,
              tvetCertificate: f.tvetCertificate
                ? { ...f.tvetCertificate, verified: true }
                : null,
            }
          : f
      ),
      pendingVerifications: prev.pendingVerifications.filter((f) => f.id !== fundiId),
    }));
  }, []);

  const handleRejectFundi = useCallback((fundiId: string) => {
    setState((prev) => ({
      ...prev,
      pendingVerifications: prev.pendingVerifications.filter((f) => f.id !== fundiId),
    }));
  }, []);

  const handleDepartmentsUpdate = useCallback((depts: Department[]) => {
    setDepartments(depts);
  }, []);

  if (deployOpen) {
    return (
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar
          role={role}
          onRoleChange={handleRoleChange}
          selectedEstate={selectedEstate}
          onEstateChange={setSelectedEstate}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeJobsCount={state.jobs.filter((j) => j.status === "in_progress" || j.status === "assigned").length}
          onOpenDeploy={() => setDeployOpen(true)}
          deployOpen
        />
        <DeploymentGuide onClose={() => setDeployOpen(false)} />
        <SpeedInsights />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        role={role}
        onRoleChange={handleRoleChange}
        selectedEstate={selectedEstate}
        onEstateChange={setSelectedEstate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeJobsCount={state.jobs.filter((j) => j.status === "in_progress" || j.status === "assigned").length}
        onOpenDeploy={() => setDeployOpen(true)}
      />

      {role === "customer" && (
        <div>
          {/* Customer sub-nav */}
          <div className="bg-white border-b border-slate-100 sticky top-16 sm:top-[72px] z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex gap-4 py-2">
                <button
                  onClick={() => setView("browse")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    view === "browse"
                      ? "bg-emerald-50 text-emerald-600"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Browse Fundis
                </button>
                <button
                  onClick={() => setView("myjobs")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    view === "myjobs"
                      ? "bg-emerald-50 text-emerald-600"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  My Jobs
                  {state.jobs.filter((j) => j.customerId === state.user.id && j.status !== "completed" && j.status !== "cancelled").length > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.5 bg-emerald-500 text-white rounded-full text-[10px]">
                      {state.jobs.filter((j) => j.customerId === state.user.id && j.status !== "completed" && j.status !== "cancelled").length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {view === "browse" ? (
            <CustomerView onNewJob={handleNewJob} />
          ) : (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
              <CustomerJobs
                jobs={state.jobs}
                onJobUpdate={handleJobUpdate}
                onAddReview={handleAddReview}
              />
            </div>
          )}
        </div>
      )}

      {role === "fundi" && (
        <FundiDashboard jobs={state.jobs} onJobUpdate={handleJobUpdate} />
      )}

      {role === "admin" && (
        <AdminPanel
          jobs={state.jobs}
          onJobUpdate={handleJobUpdate}
          pendingVerifications={state.pendingVerifications}
          onVerifyFundi={handleVerifyFundi}
          onRejectFundi={handleRejectFundi}
          departments={departments}
          onDepartmentsUpdate={handleDepartmentsUpdate}
        />
      )}
      <SpeedInsights />
    </div>
  );
}