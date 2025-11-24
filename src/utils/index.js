const recruiterOnboardingFormControls = [
  {
    label: "Company Name",
    name: "companyName",
    type: "input",
    placeholder: "Enter your company name",
    required: true,
  },
  {
    label: "Name",
    name: "name",
    type: "input",
    placeholder: "Enter your full name",
    required: true,
  },
  {
    label: "Company Role/Position",
    name: "position",
    type: "input",
    placeholder: "Enter your position in the company",
    required: true,
  },
  {
    label: "Company Website",
    name: "companyWebsite",
    type: "input",
    placeholder: "Enter your company website URL",
    required: false,
  },
  {
    label: "Company Description",
    name: "companyDescription",
    type: "textarea",
    placeholder: "Describe your company",
    required: true,
  },
];

const candidateOnboardingFormControls = [
  // Personal Details
  {
    label: "Full Name",
    name: "fullName",
    type: "input",
    placeholder: "Enter your full name",
    required: true,
  },
  {
    label: "Email Address",
    name: "email",
    type: "input",
    inputType: "email",
    placeholder: "Enter your email address",
    required: true,
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "input",
    inputType: "tel",
    placeholder: "Enter your phone number",
    required: false,
  },

  // Professional Summary
  {
    label: "Current Company",
    name: "currentCompany",
    type: "input",
    placeholder: "Enter your current company",
    required: false,
  },
  {
    label: "Total Experience (in years)",
    name: "totalExperience",
    type: "input",
    placeholder: "Enter years of experience",
    required: true,
  },
  {
    label: "Skills",
    name: "skills",
    type: "input",
    placeholder: "Enter your skills (comma separated)",
    required: true,
  },
  {
    label: "Notice Period",
    name: "noticePeriod",
    type: "input",
    placeholder: "Enter notice period",
    required: true,
  },

  // Education
  {
    label: "College/University",
    name: "college",
    type: "input",
    placeholder: "Enter your college/university name",
    required: false,
  },
  {
    label: "Graduation Year",
    name: "graduationYear",
    type: "input",
    inputType: "number",
    placeholder: "Enter graduation year",
    required: false,
  },

  // Links
  {
    label: "LinkedIn Profile",
    name: "linkedinProfile",
    type: "input",
    placeholder: "Enter your LinkedIn profile URL",
    required: true,
  },
  {
    label: "GitHub Profile",
    name: "githubProfile",
    type: "input",
    placeholder: "Enter your GitHub profile URL",
    required: false,
  },

  // Location & Resume
  {
    label: "Current Location",
    name: "location",
    type: "input",
    placeholder: "Enter your current location",
    required: true,
  },
  {
    label: "Resume / CV",
    name: "resume",
    type: "file",
    required: true,
  },
];


const initialRecruiterFormData = {
  companyName: "",
  name: "",
  position: "",
  companyWebsite: "",
  companyDescription: "",
  isPremiumMember: false,
};

const initialCandidateFormData = {
    fullName: "",
    email: "",
    phone: "",
    currentCompany: "",
    totalExperience: "",
    skills: "",
    noticePeriod: "",
    college: "",
    graduationYear: "",
    linkedinProfile: "",
    githubProfile: "",
    location: "",
    resume: null,
    isPremiumMember: false,
};

export {
  recruiterOnboardingFormControls,
  candidateOnboardingFormControls,
  initialRecruiterFormData,
  initialCandidateFormData,
};
