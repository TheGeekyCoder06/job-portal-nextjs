import Header from "../header/index.js";
import { currentUser } from "@clerk/nextjs/server";
export async function CommonLayout({ children }) {
  const user = await currentUser();
  return (
    <div className="mx-auto max-w-7xl p-6 lg:px-8">
      {/* Header Componenet */}
      <Header user={JSON.parse(JSON.stringify(user))} />
      {/* Main component */}
      <main>{children}</main>
    </div>
  );
}
