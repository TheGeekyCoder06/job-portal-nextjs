import { fetchProfileAction } from "@/actions";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
// basic flow for my app's main page
// user is authenticated -> profile info is available ? onboarding complete : redirect to onboarding
// user is not authenticated -> redirect to sign-in
// profile
export default async function Home() {
  const user = await currentUser();
  console.log("Current User:", user?.id);

  const profileInfo = await fetchProfileAction(user?.id); // Replace with actual profile info retrieval logic
  if (user && !profileInfo?.id) {
    redirect("/onboard");
  } else if (!user) {
    redirect("/sign-in");
  }
  return <section>Main Content</section>;
}
