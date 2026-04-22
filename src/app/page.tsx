"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Shield,
  FileText,
  BarChart3,
  Building2,
  Scale,
  TrendingUp,
  Users,
  Award,
  Phone,
  Mail,
  MapPin,
  X,
  Eye,
  EyeOff,
  ChevronRight,
  CheckCircle2,
  Menu,
  Star,
  Clock,
  IndianRupee,
  LogOut,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const SERVICES = [
  {
    icon: Shield,
    title: "Audit & Assurance",
    desc: "Statutory audits, internal audits, tax audits, and special purpose audits aligned with ICAI and RBI standards.",
    tags: ["Statutory Audit", "Internal Audit", "Tax Audit", "IFC Review"],
  },
  {
    icon: IndianRupee,
    title: "Direct Taxation",
    desc: "Comprehensive income tax planning, return filing, assessments, appeals, and litigation before ITAT.",
    tags: ["ITR Filing", "Tax Planning", "ITAT Appeals", "TDS Compliance"],
  },
  {
    icon: FileText,
    title: "GST & Indirect Tax",
    desc: "End-to-end GST compliance, registration, return filing, reconciliation, audits, and departmental representation.",
    tags: ["GST Returns", "GST Audit", "Refunds", "e-Invoicing"],
  },
  {
    icon: Building2,
    title: "Company Law & MCA",
    desc: "Incorporation, ROC filings, board resolutions, annual compliance, and secretarial services under Companies Act 2013.",
    tags: ["Incorporation", "ROC Filings", "Annual Compliance", "DIR-3 KYC"],
  },
  {
    icon: Scale,
    title: "FEMA & RBI Compliance",
    desc: "FEMA advisory, reporting of FDI/ODI, ECB, LRS, compounding applications, and RBI compliance.",
    tags: ["FDI Reporting", "ODI", "ECB Filing", "Compounding"],
  },
  {
    icon: TrendingUp,
    title: "CFO & Financial Advisory",
    desc: "Virtual CFO services, financial modelling, cash-flow planning, due diligence, and project finance advisory.",
    tags: ["Virtual CFO", "Due Diligence", "Projections", "Fundraising"],
  },
  {
    icon: BarChart3,
    title: "Accounting & Bookkeeping",
    desc: "Cloud-based accounting, Tally, Zoho Books, MIS reports, payroll, and monthly management accounts.",
    tags: ["Tally ERP", "Zoho Books", "MIS Reports", "Payroll"],
  },
  {
    icon: Users,
    title: "Startup & MSME Services",
    desc: "DPIIT startup recognition, MSME Udyam registration, seed fund advisory, and government scheme advisory.",
    tags: ["DPIIT", "Udyam", "Startup India", "CGTMSE"],
  },
];

const COMPLIANCES = [
  { label: "TDS / TCS Return", freq: "Quarterly", icon: Clock },
  { label: "GST Returns (GSTR-1/3B)", freq: "Monthly", icon: Clock },
  { label: "Income Tax Return", freq: "Annual", icon: Clock },
  { label: "ROC Annual Filing", freq: "Annual", icon: Clock },
  { label: "ESI / PF Returns", freq: "Monthly", icon: Clock },
  { label: "MSME Payments Audit", freq: "Annual", icon: Clock },
  { label: "FEMA FC-GPR / FC-TRS", freq: "Event-based", icon: Clock },
  { label: "Advance Tax Payment", freq: "Quarterly", icon: Clock },
];

const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "1,200+", label: "Happy Clients" },
  { value: "₹800Cr+", label: "Tax Managed Annually" },
  { value: "8", label: "Partners" },
];

const TESTIMONIALS = [
  {
    name: "Priya Deshmukh",
    role: "Director, Deshmukh Exports Ltd.",
    text: "Mehta & Associates transformed our tax structure and saved us ₹42 lakhs in the first year alone. Their GST team is exceptional.",
    stars: 5,
  },
  {
    name: "Arjun Mehrotra",
    role: "Founder, TechNova Pvt. Ltd.",
    text: "From DPIIT recognition to our Series A due diligence, they've been our trusted financial partners every step of the way.",
    stars: 5,
  },
  {
    name: "Sunita Iyer",
    role: "CFO, Supriya Infrastructure",
    text: "Their audit findings helped us identify process gaps that cost us crores. Meticulous, professional, and deeply experienced.",
    stars: 5,
  },
];

/* ─────────────────────────────────────────────
   LOGIN MODAL
───────────────────────────────────────────── */
function LoginModal({ onClose }: { onClose: () => void }) {
  const [showPwd, setShowPwd] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ email: "", password: "", fullName: "", role: "client" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password || (mode === "signup" && !form.fullName)) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "login") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });
        if (signInError) throw signInError;
      } else {
        const { error: signUpError } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: {
              full_name: form.fullName,
              role: form.role,
            },
          },
        });
        if (signUpError) throw signUpError;
        alert("Verification email sent! Please check your inbox.");
      }
      onClose();
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(11,28,61,0.75)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal-card relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: "#fff" }}
      >
        {/* Header */}
        <div
          className="px-8 pt-8 pb-6 text-white"
          style={{ background: "linear-gradient(135deg, #0B1C3D 0%, #1A3368 100%)" }}
        >
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X size={18} className="text-white/70" />
          </button>

          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4"
            style={{ background: "rgba(201,168,76,0.2)", border: "1px solid rgba(201,168,76,0.4)" }}
          >
            <Shield size={22} style={{ color: "#C9A84C" }} />
          </div>
          <h2 className="font-display text-2xl font-bold mb-1">
            {mode === "login" ? "Client Portal" : "Create Account"}
          </h2>
          <p className="text-white/60 text-sm">
            {mode === "login" 
              ? "Secure access to your financial documents" 
              : "Register for Raj & Associates digital portal"}
          </p>
        </div>

        {/* Form */}
        <div className="px-8 py-6">
          {/* Role toggle */}
          <div
            className="flex rounded-lg p-1 mb-6 gap-1"
            style={{ background: "#F1F5F9" }}
          >
            {["client", "staff"].map((role) => (
              <button
                key={role}
                id={`role-${role}-btn`}
                onClick={() => setForm((f) => ({ ...f, role }))}
                className="flex-1 py-2 rounded-md text-sm font-medium capitalize transition-all duration-200"
                style={
                  form.role === role
                    ? { background: "#0B1C3D", color: "#fff", boxShadow: "0 2px 8px rgba(11,28,61,0.25)" }
                    : { color: "#64748B" }
                }
              >
                {role === "client" ? "Client Login" : "Staff Login"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* Full Name (Sign Up only) */}
            {mode === "signup" && (
              <div className="mb-4 fade-up">
                <label
                  htmlFor="login-name"
                  className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                  style={{ color: "#64748B" }}
                >
                  Full Name
                </label>
                <input
                  id="login-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                  style={{
                    border: "1.5px solid #E2E8F0",
                    background: "#FAFAFA",
                    color: "#0B1C3D",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
                />
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                style={{ color: "#64748B" }}
              >
                Email Address
              </label>
              <input
                ref={inputRef}
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{
                  border: "1.5px solid #E2E8F0",
                  background: "#FAFAFA",
                  color: "#0B1C3D",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold uppercase tracking-wide"
                  style={{ color: "#64748B" }}
                >
                  Password
                </label>
                <button
                  type="button"
                  id="forgot-password-btn"
                  className="text-xs font-medium hover:underline"
                  style={{ color: "#C9A84C" }}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  className="w-full px-4 py-3 pr-12 rounded-lg text-sm outline-none transition-all"
                  style={{
                    border: "1.5px solid #E2E8F0",
                    background: "#FAFAFA",
                    color: "#0B1C3D",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.target.style.borderColor = "#E2E8F0")}
                />
                <button
                  type="button"
                  id="toggle-password-btn"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  style={{ color: "#94A3B8" }}
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="text-xs px-3 py-2.5 rounded-lg mb-4 flex items-start gap-2"
                style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}
              >
                <X size={14} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all disabled:opacity-70"
              style={{
                background: loading
                  ? "#94A3B8"
                  : "linear-gradient(135deg, #0B1C3D 0%, #1A3368 100%)",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Processing…
                </span>
              ) : mode === "login" ? (
                "Sign In Securely"
              ) : (
                "Create My Account"
              )}
            </button>
          </form>

          <p className="text-center text-xs mt-4" style={{ color: "#94A3B8" }}>
            {mode === "login" ? "New client?" : "Already have an account?"}{" "}
            <button
              id="mode-toggle-btn"
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="font-medium hover:underline"
              style={{ color: "#C9A84C" }}
            >
              {mode === "login" ? "Create an account" : "Sign in here"}
            </button>
          </p>
        </div>

        {/* Security badge */}
        <div
          className="px-8 py-3 flex items-center justify-center gap-2 border-t"
          style={{ borderColor: "#F1F5F9", background: "#FAFAFA" }}
        >
          <Shield size={13} style={{ color: "#94A3B8" }} />
          <span className="text-xs" style={{ color: "#94A3B8" }}>
            256-bit SSL encrypted · ICAI compliant portal
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export default function HomePage() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    const handler = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handler);
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = loginOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loginOpen]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const NAV_LINKS = [
    { label: "Services", href: "#services" },
    { label: "Compliance", href: "#compliance" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* ── NAV ── */}
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${navScrolled ? "nav-scrolled" : ""}`}
        style={navScrolled ? {} : { background: "transparent" }}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3" id="nav-logo">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{ background: "linear-gradient(135deg, #C9A84C, #E2C179)", color: "#0B1C3D" }}
            >
              R&amp;A
            </div>
            <div>
              <div className="text-white font-bold text-base leading-none">Raj &amp; Associates</div>
              <div className="text-xs leading-none mt-0.5" style={{ color: "#C9A84C" }}>
                Chartered Accountants
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="text-white text-xs font-semibold">
                    {user.user_metadata.full_name || user.email}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    {(user.user_metadata.role === 'admin' || user.email === 'carajkoffice@gmail.com') && (
                      <Link 
                        href="/admin" 
                        className="text-[10px] text-[#C9A84C] font-bold uppercase tracking-widest hover:underline"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <div className="text-white/40 text-[10px] uppercase tracking-tighter">
                      Logged in as {user.user_metadata.role || (user.email === 'carajkoffice@gmail.com' ? 'Admin' : 'Client')}
                    </div>
                  </div>
                </div>
                <button
                  id="nav-logout-btn"
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
                  title="Sign Out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button
                id="nav-login-btn"
                onClick={() => setLoginOpen(true)}
                className="px-5 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #E2C179)",
                  color: "#0B1C3D",
                }}
              >
                Client Login
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-btn"
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-all"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden px-6 pb-4"
            style={{ background: "rgba(11,28,61,0.97)", backdropFilter: "blur(12px)" }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm text-white/80 hover:text-white border-b border-white/10 transition-colors"
              >
                {l.label}
              </a>
            ))}
            {user ? (
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-white text-sm font-semibold">
                    {user.user_metadata.full_name || user.email}
                  </div>
                  {(user.user_metadata.role === 'admin' || user.email === 'carajkoffice@gmail.com') && (
                    <Link 
                      href="/admin" 
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[10px] text-[#C9A84C] font-bold uppercase tracking-widest"
                    >
                      Admin Panel
                    </Link>
                  )}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full mt-2 py-2.5 rounded-lg text-sm font-semibold border border-white/20 text-white"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                id="mobile-login-btn"
                onClick={() => { setLoginOpen(true); setMobileMenuOpen(false); }}
                className="w-full mt-4 py-2.5 rounded-lg text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E2C179)", color: "#0B1C3D" }}
              >
                Client Login
              </button>
            )}
          </div>
        )}
      </header>

      <main>
        {/* ── HERO ── */}
        <section id="hero" className="hero-bg min-h-screen flex items-center pt-16">
          <div className="max-w-7xl mx-auto px-6 py-24 w-full">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left */}
              <div>
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 fade-up"
                  style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.35)", color: "#E2C179" }}
                >
                  <Award size={13} />
                  ICAI Registered · Est. 1999
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 fade-up delay-1">
                  Your Trusted{" "}
                  <span style={{ color: "#C9A84C" }}>Financial</span>
                  <br />
                  Partner for Life
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg fade-up delay-2">
                  Raj &amp; Associates delivers precision-driven audit, tax, GST, and advisory services to 1,200+ businesses across India — with integrity at every step.
                </p>
                <div className="flex flex-wrap gap-3 fade-up delay-3">
                  <a
                    href="#services"
                    id="hero-explore-btn"
                    className="flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #C9A84C, #E2C179)", color: "#0B1C3D" }}
                  >
                    Explore Services <ChevronRight size={16} />
                  </a>
                  <button
                    id="hero-login-btn"
                    onClick={() => setLoginOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-all hover:bg-white/10"
                    style={{ border: "1.5px solid rgba(255,255,255,0.25)" }}
                  >
                    Client Portal
                  </button>
                </div>
              </div>

              {/* Right – Stats card */}
              <div className="fade-up delay-4">
                <div
                  className="rounded-2xl p-8"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-6 font-medium">
                    Firm at a Glance
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    {STATS.map((s) => (
                      <div key={s.label} className="text-center">
                        <div className="stat-shimmer text-4xl font-bold font-display mb-1">
                          {s.value}
                        </div>
                        <div className="text-white/50 text-xs font-medium">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-6 pt-6 flex items-center justify-between"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} style={{ color: "#C9A84C" }} />
                      <span className="text-white/70 text-xs">ICAI Member Firm</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} style={{ color: "#C9A84C" }} />
                      <span className="text-white/70 text-xs">ISO 9001:2015</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-24" style={{ background: "#FAFAFA" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="gold-line flex flex-col items-center">
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest mb-3"
                  style={{ color: "#C9A84C" }}
                >
                  Our Expertise
                </span>
              </div>
              <h2 className="font-display text-4xl font-bold" style={{ color: "#0B1C3D" }}>
                Comprehensive CA Services
              </h2>
              <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "#64748B" }}>
                From incorporation to exit, we cover every financial milestone of your business journey.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((s, i) => (
                <div
                  key={s.title}
                  id={`service-card-${i}`}
                  className="service-card rounded-2xl p-6 bg-white"
                  style={{ border: "1.5px solid #E2E8F0" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "linear-gradient(135deg, #0B1C3D 0%, #1A3368 100%)" }}
                  >
                    <s.icon size={20} style={{ color: "#C9A84C" }} />
                  </div>
                  <h3 className="font-semibold text-base mb-2" style={{ color: "#0B1C3D" }}>
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748B" }}>
                    {s.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: "#F5E9C8", color: "#7A5C1C" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMPLIANCE CALENDAR ── */}
        <section id="compliance" style={{ background: "#0B1C3D" }} className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "#C9A84C" }}
              >
                Never Miss a Deadline
              </span>
              <h2 className="font-display text-4xl font-bold text-white">
                Compliance Calendar
              </h2>
              <p className="mt-4 text-base max-w-xl mx-auto text-white/60">
                We proactively manage all statutory obligations so you can focus on growing your business.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPLIANCES.map((c, i) => (
                <div
                  key={c.label}
                  id={`compliance-item-${i}`}
                  className="rounded-xl p-5 flex items-start gap-4 transition-all hover:scale-[1.02]"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(201,168,76,0.15)" }}
                  >
                    <c.icon size={16} style={{ color: "#C9A84C" }} />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold leading-snug mb-1">
                      {c.label}
                    </div>
                    <div
                      className="text-xs font-medium px-2 py-0.5 rounded-full inline-block"
                      style={{ background: "rgba(201,168,76,0.15)", color: "#E2C179" }}
                    >
                      {c.freq}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                id="consultation-btn"
                onClick={() => setLoginOpen(true)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E2C179)", color: "#0B1C3D" }}
              >
                Schedule a Consultation <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24" style={{ background: "#fff" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: "#C9A84C" }}
                >
                  About the Firm
                </span>
                <h2 className="font-display text-4xl font-bold mb-6" style={{ color: "#0B1C3D" }}>
                  25 Years of Trust, Precision &amp; Integrity
                </h2>
                <p className="text-base leading-relaxed mb-4" style={{ color: "#64748B" }}>
                  Founded in 1999, Raj &amp; Associates has grown from a two-partner practice in Mumbai to a multi-city firm with 8 partners and 60+ professionals serving businesses from MSMEs to listed companies across India.
                </p>
                <p className="text-base leading-relaxed mb-8" style={{ color: "#64748B" }}>
                  Our philosophy is simple: your financial clarity is our professional obligation. We combine deep technical expertise with a proactive advisory mindset to ensure our clients are always one step ahead of regulatory and financial challenges.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    "ICAI Registered Firm",
                    "Peer Review Certified",
                    "ISO 9001:2015",
                    "DISA Qualified Partners",
                    "Empanelled with PSU Banks",
                    "RBI Approved Auditors",
                  ].map((badge) => (
                    <div key={badge} className="flex items-center gap-2">
                      <CheckCircle2 size={16} style={{ color: "#C9A84C" }} />
                      <span className="text-sm font-medium" style={{ color: "#0B1C3D" }}>
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner showcase */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "CA Ramesh Mehta", role: "Senior Partner · Tax", exp: "28 yrs" },
                  { name: "CA Sunita Mehta", role: "Partner · Audit", exp: "24 yrs" },
                  { name: "CA Vikram Joshi", role: "Partner · FEMA & RBI", exp: "18 yrs" },
                  { name: "CA Priya Iyer", role: "Partner · GST & Indirect", exp: "15 yrs" },
                ].map((p, i) => (
                  <div
                    key={p.name}
                    id={`partner-card-${i}`}
                    className="service-card rounded-2xl p-5"
                    style={{ background: "#FAFAFA", border: "1.5px solid #E2E8F0" }}
                  >
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm mb-3"
                      style={{ background: "linear-gradient(135deg, #0B1C3D 0%, #1A3368 100%)" }}
                    >
                      {p.name.split(" ").slice(1).map((n) => n[0]).join("")}
                    </div>
                    <div className="font-semibold text-sm mb-0.5" style={{ color: "#0B1C3D" }}>
                      {p.name}
                    </div>
                    <div className="text-xs mb-2" style={{ color: "#64748B" }}>
                      {p.role}
                    </div>
                    <div
                      className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block"
                      style={{ background: "#F5E9C8", color: "#7A5C1C" }}
                    >
                      {p.exp} exp.
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" className="py-24" style={{ background: "#FAFAFA" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span
                className="inline-block text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "#C9A84C" }}
              >
                Client Testimonials
              </span>
              <h2 className="font-display text-4xl font-bold" style={{ color: "#0B1C3D" }}>
                Trusted by Businesses Across India
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={t.name}
                  id={`testimonial-card-${i}`}
                  className="service-card rounded-2xl p-7 bg-white"
                  style={{ border: "1.5px solid #E2E8F0" }}
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={14} fill="#C9A84C" style={{ color: "#C9A84C" }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-5 italic" style={{ color: "#334155" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#0B1C3D" }}>
                      {t.name}
                    </div>
                    <div className="text-xs" style={{ color: "#94A3B8" }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" style={{ background: "#0B1C3D" }} className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left */}
              <div>
                <span
                  className="inline-block text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: "#C9A84C" }}
                >
                  Get in Touch
                </span>
                <h2 className="font-display text-4xl font-bold text-white mb-6">
                  Let&rsquo;s Discuss Your Financial Goals
                </h2>
                <p className="text-white/60 text-base leading-relaxed mb-8">
                  Whether you&rsquo;re a startup, an MSME, or an established enterprise — our experts are ready to provide customised solutions.
                </p>

                <div className="space-y-5">
                  {[
                    { icon: Phone, label: "Phone", value: "+91 22 4567 8900" },
                    { icon: Mail, label: "Email", value: "info@rajassociates.in" },
                    { icon: MapPin, label: "Office", value: "14th Floor, Nariman Point, Mumbai – 400 021" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "rgba(201,168,76,0.15)" }}
                      >
                        <item.icon size={17} style={{ color: "#C9A84C" }} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-white/40 mb-0.5">
                          {item.label}
                        </div>
                        <div className="text-white/90 text-sm font-medium">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right – Contact form */}
              <div
                className="rounded-2xl p-8"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <h3 className="font-semibold text-white text-lg mb-6">Send us a Message</h3>
                <form
                  id="contact-form"
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-4"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white/10 text-white placeholder-white/30 border border-white/10 focus:border-yellow-400/50 transition-colors"
                      />
                    </div>
                    <div>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white/10 text-white placeholder-white/30 border border-white/10 focus:border-yellow-400/50 transition-colors"
                      />
                    </div>
                  </div>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white/10 text-white placeholder-white/30 border border-white/10 focus:border-yellow-400/50 transition-colors"
                  />
                  <select
                    id="contact-service"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white/10 text-white/70 border border-white/10 focus:border-yellow-400/50 transition-colors"
                    style={{ background: "rgba(255,255,255,0.07)" }}
                  >
                    <option value="">Select Service</option>
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title} style={{ background: "#0B1C3D" }}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Brief description of your requirements…"
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white/10 text-white placeholder-white/30 border border-white/10 focus:border-yellow-400/50 transition-colors resize-none"
                  />
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-3 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #C9A84C, #E2C179)", color: "#0B1C3D" }}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#060F20", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/40">
              © {new Date().getFullYear()} Raj &amp; Associates, Chartered Accountants. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              {["Privacy Policy", "Terms of Use", "Disclaimer"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs text-white/40 hover:text-white/70 transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
            <div className="text-xs text-white/30">
              ICAI Firm Reg. No. 123456W
            </div>
          </div>
        </div>
      </footer>

      {/* ── LOGIN MODAL ── */}
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </>
  );
}
