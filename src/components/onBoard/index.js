"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Briefcase } from "lucide-react";
import { useState } from "react";
import CommonForm from "../common-form";
import { Button } from "../ui/button";
import {
  recruiterOnboardingFormControls,
  candidateOnboardingFormControls,
  initialCandidateFormData,
  initialRecruiterFormData,
} from "@/utils/index";

export default function OnBoard() {
  const [currentTab, setCurrentTab] = useState("candidate");
  const [recruiterFormData, setRecruiterFormData] = useState(
    initialRecruiterFormData
  );
  const [candidateFormData, setCandidateFormData] = useState(
    initialCandidateFormData
  );

  function handleTabChange(value) {
    setCurrentTab(value);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-zinc-200">
      <div className="w-full max-w-3xl glass-card shadow-2xl rounded-3xl p-10 border border-white/50 backdrop-blur-xl">
        <h1 className="text-4xl font-bold text-center mb-3 tracking-tight text-black">
          Welcome to <span className="text-blue-600">JOBSCO</span>
        </h1>
        <p className="text-center text-zinc-600 mb-10">
          Please choose your onboarding path
        </p>

        {/* TABS */}
        <Tabs
          value={currentTab}
          onValueChange={handleTabChange}
          className="w-full"
        >
          <TabsList className="relative flex w-full bg-white/40 backdrop-blur-md border border-zinc-300 rounded-full p-1 shadow-inner">
            {/* sliding highlight */}
            <div className="absolute inset-0 flex">
              <div className="indicator" />
            </div>

            <TabsTrigger
              value="candidate"
              className="relative z-10 w-1/2 py-2.5 rounded-full flex items-center justify-center gap-2
               transition-all text-sm font-medium data-[state=active]:text-black text-zinc-700"
            >
              <User className="h-4 w-4" />
              Candidate
            </TabsTrigger>

            <TabsTrigger
              value="employer"
              className="relative z-10 w-1/2 py-2.5 rounded-full flex items-center justify-center gap-2
               transition-all text-sm font-medium data-[state=active]:text-black text-zinc-700"
            >
              <Briefcase className="h-4 w-4" />
              Employer
            </TabsTrigger>
          </TabsList>

          {/* Candidate Onboarding */}
          <TabsContent value="candidate" className="mt-10 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow p-6">
              <CommonForm
                formControls={candidateOnboardingFormControls}
                formData={candidateFormData}
                setFormData={setCandidateFormData}
              />
              <Button
                type="submit"
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 text-lg"
              >
                Submit Application
              </Button>
            </div>
          </TabsContent>

          {/* Employer Onboarding */}
          <TabsContent value="employer" className="mt-10 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow p-6">
              <CommonForm
                formControls={recruiterOnboardingFormControls}
                formData={recruiterFormData}
                setFormData={setRecruiterFormData}
              />

              <Button
                type="submit"
                className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-3 text-lg"
              >
                Submit Application
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
