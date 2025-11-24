import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  role: { type: String, enum: ["candidate", "employer"], required: true },
  email: { type: String, required: true },

  isPremiumUser: { type: Boolean, default: false },
  memberShipType: { type: String, enum: ["free", "premium"], default: "free" },
  memberShipStartDate: { type: Date },
  memberShipEndDate: { type: Date },

  // Employer / Recruiter Onboarding
  employerDetails: {
    companyName: { type: String, required: true },
    name: { type: String, required: true },
    position: { type: String, required: true }, // Company role / position
    companyWebsite: { type: String },
    companyDescription: { type: String, required: true },
  },

  // Candidate Onboarding
  candidateDetails: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    currentCompany: { type: String },
    totalExperience: { type: Number, required: true },
    skills: [{ type: String, required: true }],
    noticePeriod: { type: String, required: true },

    college: { type: String },
    graduationYear: { type: Number },

    linkedinProfile: { type: String, required: true },
    githubProfile: { type: String },

    location: { type: String, required: true },
    resume: { type: String, required: true }, // resume URL / cloud link
  },
}, { timestamps: true });

const Profile = mongoose.models.Profile || mongoose.model("Profile", profileSchema);
export default Profile;
