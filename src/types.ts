export type UserRole = "customer" | "fundi" | "admin";

export type JobStatus = "open" | "assigned" | "in_progress" | "completed" | "disputed" | "cancelled";

export type PaymentStatus = "pending" | "deposit_held" | "released" | "refunded";

export interface Estate {
  id: string;
  name: string;
  area: string;
  city: string;
  county: string;
}

/** Manual trade department with sub-services, emergency rates and tool badges. */
export interface Department {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  description: string;
  hourlyRate: number;
  emergencyRate: number;
  subServices: string[];
  tools: string[];
  tvetFocus: string;
  active: boolean;
  customFeeRate?: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface TVETCertificate {
  institution: string;
  certificateNumber: string;
  level: string; // "Certificate", "Diploma", "Higher Diploma"
  graduationYear: number;
  verified: boolean;
}

export interface FundiProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  bio: string;
  profileImage: string;
  skills: string[];
  category: string;
  dailyRate: number; // KES
  location: string;
  estate: string;
  city: string;
  yearsOfExperience: number;
  tvetCertificate: TVETCertificate | null;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  jobsCompleted: number;
  availability: "available" | "busy" | "unavailable";
  featured: boolean;
  joinedDate: string;
}

export interface User {
  id: string;
  role: UserRole;
  fullName: string;
  phone: string;
  email: string;
  fundiProfile?: FundiProfile;
}

export interface Payment {
  id: string;
  jobId: string;
  amount: number;
  depositAmount: number;
  remainingAmount: number;
  status: PaymentStatus;
  mpesaCode: string;
  depositDate: string;
  releaseDate?: string;
}

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  fundiId: string;
  fundiName: string;
  skillCategory: string;
  skill: string;
  description: string;
  location: string;
  estate: string;
  city: string;
  status: JobStatus;
  budget: number;
  payment: Payment;
  createdAt: string;
  scheduledDate: string;
  completedDate?: string;
  customerRating?: number;
  customerReview?: string;
  fundiRating?: number;
  fundiReview?: string;
  urgent: boolean;
}

export interface Review {
  id: string;
  jobId: string;
  fundiId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RevenueEntry {
  id: string;
  type: "commission" | "featured" | "boost";
  amount: number;
  description: string;
  jobId?: string;
  fundiId?: string;
  date: string;
}

/* ----- Deployment / Launch Guide ----- */
export interface DeploymentStep {
  id: string;
  title: string;
  description: string;
  platform: "vercel" | "netlify" | "domain" | "mpesa";
  code?: string;
}

export interface LaunchCheckItem {
  id: string;
  label: string;
  category: string;
  done: boolean;
}

export interface AppState {
  user: User;
  jobs: Job[];
  fundis: FundiProfile[];
  reviews: Review[];
  revenue: RevenueEntry[];
  pendingVerifications: FundiProfile[];
  departments: Department[];
}