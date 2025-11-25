import Header from "../header/index.js";
import { currentUser } from "@clerk/nextjs/server";
import { fetchProfileAction } from "@/actions/index.js";
export async function CommonLayout({ children }) {
  const user = await currentUser();
  const profileInfo = await fetchProfileAction(user?.id);
  return (
    <div className="mx-auto max-w-7xl p-6 lg:px-8">
      {/* Header Componenet */}
      <Header
        profileInfo={profileInfo}
        user={JSON.parse(JSON.stringify(user))}
      />
      {/* Main component */}
      <main>{children}</main>
    </div>
  );
}
