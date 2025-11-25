import OnBoard from "@/components/onBoard";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { fetchProfileAction } from "@/actions";

export default async function OnBoardPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const profileData = await fetchProfileAction(user.id);

  if (profileData?._id) {
    if (profileData.role === "employer" && !profileData.isPremiumUser) {
      redirect("/membership");
    } else {
      redirect("/");
    }
  }

  return <OnBoard />;
}
