import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { logEvent } from "firebase/analytics";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LogIn,
  LogOut,
  UserPlus,
} from "lucide-react";
import { analytics, auth, googleProvider } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { BackButton } from "@/components/BackButton";
import { useSeo } from "@/lib/seo";
import { getLoginSeo } from "@/lib/seoData";
import { MithilaDivider } from "@/components/MithilaDivider";

type AuthMode = "signin" | "signup";

function getAuthErrorMessage(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password. Please check and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in instead.";
    case "auth/weak-password":
      return "Password should be at least 6 characters long.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Google sign-in was cancelled.";
    case "auth/popup-blocked":
      return "Sign-in popup was blocked by your browser. Allow popups and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection and try again.";
    case "auth/account-exists-with-different-credential":
      return "An account already exists with this email using a different sign-in method.";
    case "auth/unauthorized-domain":
      return "This domain is not yet authorized in Firebase Authentication settings.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled in Firebase Console yet.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export function LoginPage() {
  const { user, loading: authLoading, error: authContextError, clearError, signOut } = useAuth();
  useSeo(getLoginSeo());
  const navigate = useNavigate();
  const location = useLocation();
  const rawFrom = (location.state as { from?: string } | null)?.from;
  const redirectTo =
    typeof rawFrom === "string" && rawFrom.startsWith("/") && !rawFrom.startsWith("//")
      ? rawFrom
      : "/";

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleModeSwitch = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setNotice(null);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password || submitting) return;

    setSubmitting(true);
    setError(null);
    setNotice(null);

    try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() });
        }
        if (analytics) logEvent(analytics, "sign_up", { method: "email" });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        if (analytics) logEvent(analytics, "login", { method: "email" });
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    setNotice(null);

    try {
      await signInWithPopup(auth, googleProvider);
      if (analytics) logEvent(analytics, "login", { method: "google" });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setError("Enter your email address above first to receive a reset link.");
      return;
    }
    setSubmitting(true);
    setError(null);
    setNotice(null);

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice(`Password reset email sent to ${email.trim()}.`);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await signOut();
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
      <section className="paper-grain py-12 sm:py-16 flex-1 flex items-center">
        <div className="mx-auto w-full max-w-[520px] px-4 sm:px-8">
          <div className="mb-5">
            <BackButton fallbackTo="/" label="Back to Home" />
          </div>
          <div className="rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-6 sm:p-10 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.16)]">
            {authContextError && !error && (
              <div
                role="alert"
                className="mb-5 flex items-start justify-between gap-2.5 rounded-lg border border-[#6E1414]/30 bg-[#6E1414]/8 px-4 py-3 text-sm text-[#6E1414]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <p>{authContextError}</p>
                </div>
                <button
                  type="button"
                  onClick={clearError}
                  className="text-xs font-semibold underline shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
            {authLoading ? (
              <div className="py-14 flex flex-col items-center justify-center gap-3 text-[#5A5147]">
                <Loader2 className="w-6 h-6 animate-spin text-[#6E1414]" />
                <p className="text-sm">Checking session...</p>
              </div>
            ) : user ? (
              <div className="text-center space-y-5 py-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#6E1414] text-[#F4ECE0] font-serif text-xl font-bold">
                  {(user.displayName || user.email || "P").charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414]">
                    Signed In
                  </p>
                  <h1 className="mt-1 font-serif text-[1.9rem] font-bold text-[#1E1B18]">
                    {user.displayName || "POKHAR Member"}
                  </h1>
                  {user.email && (
                    <p className="mt-1 text-sm text-[#5A5147]">{user.email}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/flavours"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#6E1414] px-6 py-2.5 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors"
                  >
                    Explore Flavours
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#6E1414]/30 px-6 py-2.5 text-sm font-semibold text-[#6E1414] hover:bg-[#E9DEC9]/70 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center mb-7">
                  <div className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414] mb-2">
                    <span className="h-px w-6 bg-[#6E1414]/45" />
                    <span>POKHAR Account</span>
                    <span className="h-px w-6 bg-[#6E1414]/45" />
                  </div>
                  <h1 className="font-serif text-[1.95rem] sm:text-[2.35rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#6E1414]">
                    {mode === "signin" ? "Welcome Back" : "Create Account"}
                  </h1>
                  <p className="mt-2 text-sm text-[#5A5147]">
                    {mode === "signin"
                      ? "Sign in to manage your POKHAR orders and preferences."
                      : "Join POKHAR for faster checkout and wholesale inquiries."}
                  </p>
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-2 rounded-full bg-[#E9DEC9]/70 p-1 mb-6">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("signin")}
                    className={`rounded-full py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      mode === "signin"
                        ? "bg-[#6E1414] text-[#F4ECE0]"
                        : "text-[#5A5147] hover:text-[#1E1B18]"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch("signup")}
                    className={`rounded-full py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      mode === "signup"
                        ? "bg-[#6E1414] text-[#F4ECE0]"
                        : "text-[#5A5147] hover:text-[#1E1B18]"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleEmailAuth} className="space-y-4">
                  {mode === "signup" && (
                    <div>
                      <label
                        htmlFor="login-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="login-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147]"
                      >
                        Password
                      </label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          disabled={submitting}
                          className="text-xs font-medium text-[#6E1414] hover:underline cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        autoComplete={mode === "signin" ? "current-password" : "new-password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] pl-4 pr-11 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5147] hover:text-[#1E1B18] cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#6E1414]/30 bg-[#6E1414]/8 px-4 py-3 text-sm text-[#6E1414]"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  {notice && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-lg border border-[#3D5236]/30 bg-[#3D5236]/10 px-4 py-3 text-sm text-[#3D5236]"
                    >
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                      <p>{notice}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1414] px-7 py-3.5 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Please wait...</span>
                      </>
                    ) : mode === "signin" ? (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Sign In</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" />
                        <span>Create Account</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#1E1B18]/12" />
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                    Or
                  </span>
                  <span className="h-px flex-1 bg-[#1E1B18]/12" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#1E1B18]/20 bg-[#F4ECE0] px-6 py-3 text-sm font-semibold text-[#1E1B18] hover:bg-[#E9DEC9] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <MithilaDivider variant="footer" />
    </div>
  );
}
