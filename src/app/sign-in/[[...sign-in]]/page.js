"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 via-white to-zinc-200 p-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-8 border border-zinc-200">
        <h1 className="text-3xl font-bold text-center mb-6 tracking-tight">
          Welcome Back
        </h1>
        <p className="text-center text-zinc-600 mb-6">
          Sign in to continue to <span className="font-semibold">JOBSCO</span>
        </p>

        <SignIn
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-black hover:bg-zinc-800 text-white font-medium rounded-lg py-2",
              input:
                "border border-zinc-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black",
              card: "shadow-none",
            },
          }}
          path="/sign-in"
          routing="path"
        />
      </div>
    </div>
  );
}
