"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function LoginSection() {
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"candidate" | "employer">(
    "candidate"
  );
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "signup") {
      setSubmittedMessage(
        `Welcome${fullName ? `, ${fullName}` : ""}! Your ${accountType} account has been created.`
      );
    } else {
      setSubmittedMessage(`Signed in as ${email || "SkillKwiz user"}.`);
    }
  };

  return (
    <section className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Bright, light-themed image */}
          <div className="w-full md:w-1/2 relative min-h-[280px] md:min-h-[440px] bg-[#f4f8ff]">
            <Image
              src="/images/blogpage/4.png"
              alt="Professionals collaborating on skill assessments in a bright workspace"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-sm border border-blue-100">
              <p className="text-sm font-bold text-[#00418d]">
                Verified Skills. Smarter Hiring.
              </p>
              <p className="text-xs text-gray-700 mt-1">
                Join thousands of candidates and employers using SkillKwiz
                secure assessment centers.
              </p>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              {/* Sign In / Sign Up Toggle Tabs */}
              <div className="flex rounded-lg bg-[#002d66] p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signin");
                    setSubmittedMessage(null);
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${
                    authMode === "signin"
                      ? "bg-white text-[#00418d]"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("signup");
                    setSubmittedMessage(null);
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${
                    authMode === "signup"
                      ? "bg-white text-[#00418d]"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-4">
                {authMode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              {submittedMessage && (
                <div className="mb-4 rounded-md bg-emerald-500/20 border border-emerald-300/50 text-white p-3 text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span>{submittedMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {authMode === "signup" && (
                  <>
                    <div>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        required
                        className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAccountType("candidate")}
                        className={`py-2 px-3 rounded-md text-xs font-semibold border transition-colors ${
                          accountType === "candidate"
                            ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Candidate
                      </button>
                      <button
                        type="button"
                        onClick={() => setAccountType("employer")}
                        className={`py-2 px-3 rounded-md text-xs font-semibold border transition-colors ${
                          accountType === "employer"
                            ? "bg-[#f6c648] text-[#00418d] border-[#f6c648]"
                            : "bg-transparent text-white border-white/40 hover:border-white"
                        }`}
                      >
                        Employer
                      </button>
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                {authMode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <Link
                      href="/services"
                      className="text-white hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                >
                  {authMode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <div className="text-center text-white text-sm">
                  {authMode === "signin" ? (
                    <p>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signup");
                          setSubmittedMessage(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode("signin");
                          setSubmittedMessage(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </p>
                  )}
                </div>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-xs text-blue-100">— Or Continue with —</p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <Image
                        src="/images/homepage/google 1.svg"
                        alt="Google"
                        width={20}
                        height={20}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

