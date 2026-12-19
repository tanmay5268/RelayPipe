import type { Metadata } from "next";
import "./globals.css";
import "./home.css";
import { cn } from "@/lib/utils";
import { ClerkProvider } from "@clerk/nextjs";
import { MotionConfig } from "framer-motion";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import { ToastProvider } from "@/components/ui/toast-context";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const geistMono = localFont({ src: "./fonts/GeistMonoVF.woff", variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "RelayPipe — File processing for apps",
  description:
    "Route JPEG, PNG, WEBP and PDF uploads through a tracked processing pipeline, with job status and outputs in the workspace and API.",
  openGraph: {
    title: "RelayPipe — File processing for apps",
    description: "Process file uploads through a tracked pipeline in the workspace or over HTTP.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "RelayPipe — File processing for apps", description: "Process file uploads through a tracked pipeline in the workspace or over HTTP." },
  other: {
    "page-type": "software",
    "site-kind": "software",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-buttons="solid"
      data-motion="standard"
      className={cn(
        "dark",
        manrope.variable,
        geistMono.variable,
      )}
    >
      <body className="font-sans antialiased">
        <ToastProvider>
          <ClerkProvider>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </ClerkProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
