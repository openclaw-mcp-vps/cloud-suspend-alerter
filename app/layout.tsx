import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Suspend Alerter — Early Warning for Cloud Account Suspensions",
  description: "Monitor cloud account health metrics and billing patterns to predict suspension risk before it happens. Supports AWS, GCP, and Azure."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eb1d2404-db1e-4174-b89e-c4d727826fc3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
