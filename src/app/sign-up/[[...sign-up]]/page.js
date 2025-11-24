"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-100 via-white to-zinc-200 p-4">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-md shadow-2xl rounded-2xl p-8 border border-zinc-200">
        
        <h1 className="text-3xl font-bold text-center mb-6 tracking-tight">
          Create Your Account
        </h1>

        <p className="text-center text-zinc-600 mb-6">
          Join <span className="font-semibold">JOBSCO</span> and start exploring opportunities
        </p>

        <SignUp
          appearance={{
            elements: {
              formButtonPrimary:
                "bg-black hover:bg-zinc-800 text-white font-medium rounded-lg py-2",
              input:
                "border border-zinc-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black",
              card: "shadow-none",
            },
          }}
          path="/sign-up"
          routing="path"
        />

        <p className="text-center text-sm mt-6 text-zinc-600">
          Already have an account?
          <a href="/sign-in" className="font-medium text-black hover:underline ml-1">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
