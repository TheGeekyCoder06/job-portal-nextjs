'use server';

import connectDB from "@/db/dbConfig";
import Profile from "@/models/profile";
import { redirect } from "next/navigation";

// ==============================
// CREATE PROFILE ACTION
// ==============================
export async function createProfileAction(formData) {
  console.log("🔥 SERVER ACTION TRIGGERED");
  console.log("DATA RECEIVED:", formData);

  await connectDB();

  // Create the profile in DB
  const result = await Profile.create(formData);
  console.log("🔥 DB INSERT RESULT:", result);

  // Redirect based on role + membership status
  if (result.role === "employer") {
    redirect("/membership");
  }

  // If candidate:
  redirect("/");
}

// ==============================
// FETCH PROFILE ACTION
// ==============================
export async function fetchProfileAction(id) {
  await connectDB();
  const result = await Profile.findOne({ userId: id });
  return JSON.parse(JSON.stringify(result));
}
