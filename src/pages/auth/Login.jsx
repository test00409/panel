import { useState, useEffect } from "react";
import { Eye, EyeOff, AlertCircle, CheckCircle2, Mail, Lock, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import useAuthStore from "../../store/authStore";

// ─── Validation helpers ────────────────────────────────────────────
function validateEmail(v) {
  if (!v.trim()) return "Email address is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address";
  return "";
}

function validatePassword(v) {
  if (!v) return "Password is required";
  if (v.length < 6) return "Password must be at least 6 characters";
  return "";
}

function getPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Weak",        color: "#E24B4A" },
    { label: "Fair",        color: "#EF9F27" },
    { label: "Strong",      color: "#1D9E75" },
    { label: "Very strong", color: "#1D9E75" },
  ];
  return { score, ...(map[score - 1] ?? { label: "", color: "#E5E7EB" }) };
}

// ─── Field error ───────────────────────────────────────────────────
function FieldError({ msg }) {
  if (!msg) return <div className="min-h-[18px]" />;
  return (
    <p className="flex items-center gap-1 text-[11.5px] text-red-500 mt-1.5 animate-[fadeUp_.2s_ease_both]">
      <AlertCircle size={12} />
      {msg}
    </p>
  );
}

// ─── Animated orb ─────────────────────────────────────────────────
function Orb({ className }) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{ background: "radial-gradient(circle, rgba(204,172,109,.18) 0%, transparent 70%)" }}
    />
  );
}

// ─── Main component ────────────────────────────────────────────────
export default function Login() {
  const navigate  = useNavigate();
  const login     = useAuthStore((s) => s.login);

  const [mounted,      setMounted]      = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [globalError,  setGlobalError]  = useState("");

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [touched,  setTouched]  = useState({ email: false, password: false });

  useEffect(() => { setMounted(true); }, []);

  const emailError = touched.email    ? validateEmail(formData.email)       : "";
  const passError  = touched.password ? validatePassword(formData.password) : "";
  const strength   = getPasswordStrength(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setGlobalError("");
  };

  const handleBlur = (field) =>
    setTouched(prev => ({ ...prev, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (validateEmail(formData.email) || validatePassword(formData.password)) return;
    try {
      setLoading(true);
      setGlobalError("");
      const { data } = await api.post("/admin/login", formData);
      login(data);
      navigate("/");
    } catch (err) {
      setGlobalError(err?.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) => {
    const hasError  = field === "email" ? emailError : passError;
    const hasValue  = formData[field];
    const isTouched = touched[field];
    return [
      "w-full h-[46px] rounded-[14px] border bg-white text-[13.5px] text-gray-800",
      "placeholder:text-gray-300 outline-none transition-all duration-200",
      "focus:ring-[3px]",
      field === "password" ? "pl-10 pr-11" : "pl-10 pr-4",
      hasError
        ? "border-red-400 focus:border-red-400 focus:ring-red-100"
        : isTouched && hasValue
        ? "border-emerald-400 focus:border-[#CCAC6D] focus:ring-[#CCAC6D]/10"
        : "border-gray-200 focus:border-[#CCAC6D] focus:ring-[#CCAC6D]/10",
    ].join(" ");
  };

  return (
    <>
      {/* Keyframes */}
      <style>{`
        @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
        @keyframes orb1     { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-14px)} }
        @keyframes orb2     { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-16px,18px)} }
        @keyframes float    { 0%,100%{transform:translateY(0) rotate(8deg)} 50%{transform:translateY(-10px) rotate(8deg)} }
        @keyframes ringPulse{ 0%{box-shadow:0 0 0 0 rgba(204,172,109,.4)} 70%{box-shadow:0 0 0 10px rgba(204,172,109,0)} 100%{box-shadow:0 0 0 0 rgba(204,172,109,0)} }
        @keyframes shimmer  { 0%,100%{opacity:.4} 50%{opacity:1} }
        @keyframes slideIn  { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
        @keyframes spin     { to{transform:rotate(360deg)} }
        .anim-orb1 { animation: orb1 7s ease-in-out infinite; }
        .anim-orb2 { animation: orb2 9s ease-in-out infinite; }
        .anim-float{ animation: float 4s ease-in-out infinite; }
        .anim-ring { animation: ringPulse 3s ease-in-out infinite; }
        .anim-shimmer{ animation: shimmer 2s ease-in-out infinite; }
        .anim-spin { animation: spin .7s linear infinite; }
        .feat-1{ animation: slideIn .5s .3s both; }
        .feat-2{ animation: slideIn .5s .45s both; }
        .feat-3{ animation: slideIn .5s .6s both; }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-[#f5f2eb] to-[#ede8dd] flex items-center justify-center p-4">
        {/* Card */}
        <div
          className="w-full max-w-[920px] bg-white rounded-[28px] shadow-2xl overflow-hidden grid md:grid-cols-2 min-h-[560px]"
          style={mounted ? { animation: "fadeUp .6s cubic-bezier(.22,.61,.36,1) both" } : { opacity: 0 }}
        >

          {/* ── LEFT PANEL ── */}
          <div className="hidden md:flex flex-col items-center justify-center bg-[#0f172a] relative overflow-hidden px-10 py-12 text-center">

            {/* Floating orbs */}
            <div className="anim-orb1 absolute top-[-40px] left-[-40px] w-[220px] h-[220px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(204,172,109,.18) 0%, transparent 70%)" }} />
            <div className="anim-orb2 absolute bottom-[-30px] right-[-30px] w-[180px] h-[180px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(204,172,109,.15) 0%, transparent 70%)" }} />

            {/* Logo ring */}
            <div className="anim-ring relative z-10 w-16 h-16 rounded-full border border-[#CCAC6D]/30 flex items-center justify-center mb-5">
              <div className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #ccac6d, #a88a4e)" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" className="w-5 h-5">
                  <path d="M12 2c0 0-4 4-4 8a4 4 0 008 0c0-4-4-8-4-8z" />
                  <path d="M8 10c0 0-3 2-3 5a3 3 0 006 0" opacity=".5" />
                </svg>
              </div>
            </div>

            <h1 className="relative z-10 text-white text-[13px] font-medium tracking-[3px] uppercase mb-1">
              Perfumerykart
            </h1>
            <p className="relative z-10 text-[#CCAC6D] text-[10px] tracking-[4px] uppercase mb-7 opacity-80">
              Admin Console
            </p>

            <div className="relative z-10 w-8 h-px bg-[#CCAC6D]/35 mb-7" />

            {[
              "Premium collection control",
              "Inventory & order management",
              "Analytics dashboard",
            ].map((feat, i) => (
              <div key={feat} className={`feat-${i + 1} flex items-center gap-3 mb-3 relative z-10`}>
                <div className="anim-shimmer w-1.5 h-1.5 rounded-full bg-[#CCAC6D] flex-shrink-0" />
                <p className="text-white/60 text-[13px] tracking-wide">{feat}</p>
              </div>
            ))}

            {/* Bottle decoration */}
            <div className="absolute bottom-6 right-6 z-10 w-[52px] h-[52px] rounded-full border border-[#CCAC6D]/15 flex items-center justify-center">
              <div className="anim-float w-[18px] h-[32px] rounded-[4px]"
                style={{ background: "linear-gradient(180deg, rgba(255,255,255,.1) 0%, rgba(204,172,109,.25) 100%)" }} />
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="w-full max-w-sm mx-auto">

              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide mb-4"
                style={{
                  background: "rgba(204,172,109,.1)",
                  border: "1px solid rgba(204,172,109,.25)",
                  color: "#a88a4e",
                  animation: "fadeUp .5s .1s both",
                }}
              >
                <span className="anim-shimmer w-1.5 h-1.5 rounded-full bg-[#CCAC6D] inline-block" />
                Admin portal
              </div>

              {/* Heading */}
              <h2 style={{ animation: "fadeUp .5s .15s both" }}
                className="text-[26px] font-semibold text-[#111827] mb-1.5">
                Welcome back
              </h2>
              <p style={{ animation: "fadeUp .5s .2s both" }}
                className="text-gray-500 text-[13.5px] mb-8">
                Sign in to access the admin dashboard
              </p>

              {/* Global error */}
              {globalError && (
                <div className="mb-5 flex items-start gap-2.5 p-3.5 bg-red-50 text-red-700 rounded-xl text-[13px] border border-red-100"
                  style={{ animation: "fadeUp .2s ease both" }}>
                  <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                  {globalError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>

                {/* Email */}
                <div className="mb-[18px]" style={{ animation: "fadeUp .5s .25s both" }}>
                  <label className="text-[11.5px] font-medium text-gray-500 block mb-2 tracking-wide" htmlFor="email">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input
                      type="email" name="email" id="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      placeholder="admin@perfumerykart.com"
                      autoComplete="email"
                      className={inputClass("email")}
                    />
                    {touched.email && !emailError && formData.email && (
                      <CheckCircle2 size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none"
                        style={{ animation: "fadeIn .2s ease both" }} />
                    )}
                  </div>
                  <FieldError msg={emailError} />
                </div>

                {/* Password */}
                <div className="mb-[18px]" style={{ animation: "fadeUp .5s .35s both" }}>
                  <label className="text-[11.5px] font-medium text-gray-500 block mb-2 tracking-wide" htmlFor="password">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password" id="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={() => handleBlur("password")}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className={inputClass("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#CCAC6D] transition-colors duration-200"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>

                  {/* Strength meter */}
                  {formData.password && (
                    <div className="mt-2" style={{ animation: "fadeUp .2s ease both" }}>
                      <div className="h-[3px] bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(strength.score * 25, 8)}%`, background: strength.color }}
                        />
                      </div>
                      <p className="text-[11px] mt-1 transition-colors duration-300" style={{ color: strength.color }}>
                        {strength.label}
                      </p>
                    </div>
                  )}

                  <FieldError msg={passError} />
                </div>

                {/* Remember + Forgot */}
                <div className="flex items-center justify-between mb-5" style={{ animation: "fadeUp .5s .4s both" }}>
                  <label className="flex items-center gap-2 cursor-pointer text-[13px] text-gray-500">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-[#CCAC6D] cursor-pointer" />
                    Remember me
                  </label>
                  <button type="button" className="text-[13px] text-[#CCAC6D] hover:underline transition-all">
                    Forgot password?
                  </button>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{ animation: "fadeUp .5s .45s both" }}
                  className="w-full h-[46px] rounded-[14px] bg-[#111827] text-white text-[14.5px] font-medium tracking-wide
                    hover:bg-black hover:shadow-[0_8px_24px_rgba(0,0,0,.18)]
                    active:scale-[0.985] transition-all duration-200
                    disabled:opacity-60 disabled:cursor-not-allowed
                    flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="anim-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".3" />
                        <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      Signing in…
                    </>
                  ) : "Sign in"}
                </button>
              </form>

              <p className="text-center text-gray-400 text-[11px] mt-8" style={{ animation: "fadeUp .5s .5s both" }}>
                © 2026 Perfumerykart. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}