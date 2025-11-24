import "./globals.css";
import { Suspense } from "react";
import Loading from "./loading";
import { CommonLayout } from "@/components/common-layout";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata = {
  title: "Job Portal",
  description: "A job portal application built with Next.js and Clerk",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <Suspense fallback={<Loading />}>
            <CommonLayout>{children}</CommonLayout>
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  );
}
