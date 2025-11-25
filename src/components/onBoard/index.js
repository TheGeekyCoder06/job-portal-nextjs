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

import { createProfileAction } from "@/actions/index";
import { useUser } from "@clerk/nextjs";

export default function OnBoard() {
  const [currentTab, setCurrentTab] = useState("candidate");
  const [recruiterFormData, setRecruiterFormData] = useState(
    initialRecruiterFormData
  );
  const [candidateFormData, setCandidateFormData] = useState(
    initialCandidateFormData
  );

  const { user } = useUser();

  function handleTabChange(value) {
    setCurrentTab(value);
  }

  // ------------ VALIDATIONS -------------
  function isEmployerFormValid() {
    return (
      recruiterFormData.companyName?.trim() &&
      recruiterFormData.name?.trim() &&
      recruiterFormData.position?.trim() &&
      recruiterFormData.companyDescription?.trim()
    );
  }

  function isCandidateFormValid() {
    return (
      candidateFormData.fullName?.trim() &&
      candidateFormData.email?.trim() &&
      candidateFormData.totalExperience?.toString().trim() &&
      candidateFormData.skills?.trim() &&
      candidateFormData.noticePeriod?.trim() &&
      candidateFormData.linkedinProfile?.trim() &&
      candidateFormData.location?.trim() &&
      candidateFormData.resume
    );
  }

  // ------------ FINAL SUBMIT FUNCTION (SERVER ACTION CALL) -------------
  async function handleCreateProfile() {
    const data =
      currentTab === "candidate" ? candidateFormData : recruiterFormData;

    const basePayload = {
      userId: user.id,
      role: currentTab,
      email: user.emailAddresses[0].emailAddress,
      isPremiumUser: data.isPremiumMember || false,
      memberShipType: data.isPremiumMember ? "premium" : "free",
      memberShipStartDate: data.isPremiumMember ? new Date() : null,
      memberShipEndDate: data.isPremiumUser
        ? new Date(new Date().setFullYear(new Date().getFullYear() + 1))
        : null,
    };

    let finalPayload;

    if (currentTab === "candidate") {
      finalPayload = {
        ...basePayload,
        candidateDetails: {
          fullName: data.fullName,
          email: data.email,
          phone: data.phone || "",
          currentCompany: data.currentCompany || "",
          totalExperience: Number(data.totalExperience),
          skills: data.skills.split(",").map((s) => s.trim()),
          noticePeriod: data.noticePeriod,

          college: data.college || "",
          graduationYear: Number(data.graduationYear) || null,

          linkedinProfile: data.linkedinProfile,
          githubProfile: data.githubProfile || "",

          location: data.location,
          resume: data.resume,
        },
        employerDetails: undefined, // IMPORTANT
      };
    } else {
      finalPayload = {
        ...basePayload,
        employerDetails: {
          companyName: data.companyName,
          name: data.name,
          position: data.position,
          companyWebsite: data.companyWebsite || "",
          companyDescription: data.companyDescription,
        },
        candidateDetails: undefined, // IMPORTANT
      };
    }

    console.log("Final payload sent to server action:", finalPayload);

    await createProfileAction(finalPayload, "/onboard");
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

        <Tabs
          value={currentTab}
          onValueChange={handleTabChange}
          className="w-full"
        >
          <TabsList className="relative flex w-full bg-white/40 backdrop-blur-md border border-zinc-300 rounded-full p-1 shadow-inner">
            <TabsTrigger
              value="candidate"
              className="relative z-10 w-1/2 py-2.5 rounded-full flex items-center justify-center gap-2 text-sm font-medium"
            >
              <User className="h-4 w-4" /> Candidate
            </TabsTrigger>

            <TabsTrigger
              value="employer"
              className="relative z-10 w-1/2 py-2.5 rounded-full flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Briefcase className="h-4 w-4" /> Employer
            </TabsTrigger>
          </TabsList>

          {/* Candidate */}
          <TabsContent value="candidate" className="mt-10 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow p-6">
              <CommonForm
                formControls={candidateOnboardingFormControls}
                formData={candidateFormData}
                setFormData={setCandidateFormData}
                isButtonDisabled={!isCandidateFormValid()}
                action={handleCreateProfile}
              />

              <Button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white text-lg">
                Submit Application
              </Button>
            </div>
          </TabsContent>

          {/* Employer */}
          <TabsContent value="employer" className="mt-10 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow p-6">
              <CommonForm
                formControls={recruiterOnboardingFormControls}
                formData={recruiterFormData}
                setFormData={setRecruiterFormData}
                isButtonDisabled={!isEmployerFormValid()}
                action={handleCreateProfile}
              />

              <Button className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg">
                Submit Application
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
