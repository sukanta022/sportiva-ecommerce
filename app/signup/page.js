"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile,
} from "firebase/auth";

import { auth } from "@/lib/firebase/config";

export default function SignUpPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
        if (error) setError("");
    };

    // Dynamic Password Strength Calculator
    const getPasswordStrength = (pass) => {
        if (!pass) return 0;
        let score = 0;
        if (pass.length >= 6) score += 33;
        if (pass.length >= 8) score += 33;
        if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score += 34;
        return score;
    };

    const passwordStrength = getPasswordStrength(formData.password);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        const { name, email, password, confirmPassword } = formData;

        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!acceptedTerms) {
            setError("Please accept the Terms & Conditions to continue.");
            return;
        }

        try {
            setLoading(true);

            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name.trim(),
            });

            toast.success("Account created successfully!", {
                duration: 2500,
            });

            setTimeout(() => {
                router.push("/");
            }, 700);
        } catch (error) {
            console.error("Sign up error:", error);

            if (error.code === "auth/email-already-in-use") {
                setError("An account already exists with this email.");
            } else if (error.code === "auth/invalid-email") {
                setError("Please enter a valid email address.");
            } else if (error.code === "auth/weak-password") {
                setError("Password is too weak.");
            } else {
                setError("Unable to create your account. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignUp = async () => {
        setError("");

        if (!acceptedTerms) {
            setError("Please accept the Terms & Conditions to continue.");
            return;
        }

        try {
            setGoogleLoading(true);

            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);

            toast.success("Welcome! Your account is ready.", {
                duration: 2500,
            });

            setTimeout(() => {
                router.push("/");
            }, 700);
        } catch (error) {
            console.error("Google sign up error:", error);

            if (error.code === "auth/popup-closed-by-user") {
                setError("Google sign-in was cancelled.");
            } else {
                setError("Unable to continue with Google. Please try again.");
            }
        } finally {
            setGoogleLoading(false);
        }
    };

    const isLoading = loading || googleLoading;

    return (
        <main className="relative flex min-h-screen w-full items-center justify-center bg-neutral-950 p-4 sm:p-6 lg:p-8 selection:bg-green-500 selection:text-neutral-950">

            {/* Dynamic Background Effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-green-500/15 blur-[120px]" />
                <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-emerald-600/10 blur-[120px]" />
            </div>

            {/* Auth Card Box */}
            <div className="relative w-full max-w-[440px] animate-[fadeIn_0.4s_ease-out]">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/80 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">

                    {/* Top Decorative Line */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-80" />

                    {/* Logo & Header Header */}
                    <div className="text-center">
                        <Link
                            href="/"
                            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-green-600 to-green-400 font-black text-neutral-950 shadow-lg shadow-green-500/25 transition-transform duration-300 hover:scale-105 active:scale-95"
                        >
                            <span className="text-2xl font-black italic">S</span>
                        </Link>

                        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                            Create an account
                        </h1>
                        <p className="mt-1.5 text-xs text-neutral-400">
                            Join SportsHub to access exclusive sports gear
                        </p>
                    </div>

                    {/* Error Notice */}
                    {error && (
                        <div
                            role="alert"
                            className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-400 animate-[shake_0.2s_ease-in-out]"
                        >
                            <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">

                        {/* Full Name */}
                        <div>
                            <label htmlFor="name" className="mb-1 block text-xs font-semibold text-neutral-300">
                                Full Name
                            </label>
                            <div className="relative">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    disabled={isLoading}
                                    className="h-11 w-full rounded-xl border border-neutral-800 bg-neutral-950/60 pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-200 focus:border-green-500 focus:bg-neutral-950 focus:ring-2 focus:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="mb-1 block text-xs font-semibold text-neutral-300">
                                Email Address
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    disabled={isLoading}
                                    className="h-11 w-full rounded-xl border border-neutral-800 bg-neutral-950/60 pl-10 pr-4 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-200 focus:border-green-500 focus:bg-neutral-950 focus:ring-2 focus:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className="mb-1 block text-xs font-semibold text-neutral-300">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Min. 6 characters"
                                    disabled={isLoading}
                                    className="h-11 w-full rounded-xl border border-neutral-800 bg-neutral-950/60 pl-10 pr-10 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-200 focus:border-green-500 focus:bg-neutral-950 focus:ring-2 focus:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 focus:outline-none"
                                >
                                    {showPassword ? (
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.682-.763c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m-1.2 1.2a9.96 9.96 0 01-3.61 1.05m-4.2-12.2l12 12" /></svg>
                                    ) : (
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    )}
                                </button>
                            </div>

                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <div className="mt-1.5 flex items-center gap-2">
                                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-neutral-800">
                                        <div
                                            className={`h-full transition-all duration-300 ${passwordStrength <= 33
                                                    ? "w-1/3 bg-red-500"
                                                    : passwordStrength <= 66
                                                        ? "w-2/3 bg-yellow-500"
                                                        : "w-full bg-green-500"
                                                }`}
                                        />
                                    </div>
                                    <span className="text-[10px] text-neutral-400">
                                        {passwordStrength <= 33 ? "Weak" : passwordStrength <= 66 ? "Medium" : "Strong"}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label htmlFor="confirmPassword" className="mb-1 block text-xs font-semibold text-neutral-300">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Re-enter password"
                                    disabled={isLoading}
                                    className="h-11 w-full rounded-xl border border-neutral-800 bg-neutral-950/60 pl-10 pr-10 text-sm text-white placeholder-neutral-500 outline-none transition-all duration-200 focus:border-green-500 focus:bg-neutral-950 focus:ring-2 focus:ring-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <svg className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 focus:outline-none"
                                >
                                    {showConfirmPassword ? (
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.025 10.025 0 013.682-.763c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m-1.2 1.2a9.96 9.96 0 01-3.61 1.05m-4.2-12.2l12 12" /></svg>
                                    ) : (
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <label className="flex cursor-pointer items-start gap-2.5 pt-1">
                            <input
                                type="checkbox"
                                checked={acceptedTerms}
                                onChange={(event) => setAcceptedTerms(event.target.checked)}
                                disabled={isLoading}
                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-neutral-700 bg-neutral-900 accent-green-500 focus:ring-0 focus:ring-offset-0 disabled:opacity-50"
                            />
                            <span className="text-[11px] leading-relaxed text-neutral-400">
                                I agree to the{" "}
                                <Link href="/terms" className="font-semibold text-neutral-200 underline underline-offset-2 hover:text-green-400">
                                    Terms & Conditions
                                </Link>{" "}
                                and{" "}
                                <Link href="/privacy" className="font-semibold text-neutral-200 underline underline-offset-2 hover:text-green-400">
                                    Privacy Policy
                                </Link>
                                .
                            </span>
                        </label>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="mt-2 flex h-11 w-full items-center justify-center rounded-xl bg-green-500 text-sm font-bold text-neutral-950 shadow-lg shadow-green-500/20 transition-all duration-200 hover:bg-green-400 hover:shadow-green-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-950 border-t-transparent" />
                                    <span>Creating Account...</span>
                                </div>
                            ) : (
                                "Create Account"
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-neutral-800" />
                        <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
                            OR
                        </span>
                        <div className="h-px flex-1 bg-neutral-800" />
                    </div>

                    {/* Google Button */}
                    <button
                        type="button"
                        onClick={handleGoogleSignUp}
                        disabled={isLoading}
                        className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 text-sm font-semibold text-white transition-all duration-200 hover:border-neutral-700 hover:bg-neutral-900 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {googleLoading ? (
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                <span>Connecting...</span>
                            </div>
                        ) : (
                            <>
                                <svg className="h-4 w-4" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                                </svg>
                                <span>Continue with Google</span>
                            </>
                        )}
                    </button>

                    {/* Sign In Footer */}
                    <p className="mt-6 text-center text-xs text-neutral-400">
                        Already have an account?{" "}
                        <Link
                            href="/signin"
                            className="font-semibold text-green-400 transition-colors hover:text-green-300 underline underline-offset-2"
                        >
                            Sign In
                        </Link>
                    </p>

                </div>
            </div>
        </main>
    );
}