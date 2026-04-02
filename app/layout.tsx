import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Sidebar from "@/components/layout/Sidebar";
import CreateProjectModal from "@/components/projects/create-project-modal";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your creative studio projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={cn(
          "flex min-h-screen bg-[#f3f4f8] font-sans antialiased",
          inter.variable,
          manrope.variable,
        )}
      >
        <Sidebar />

        {/* 2. Main Content */}
        <main className="ml-64 flex-1">{children}</main>
        <CreateProjectModal />
      </body>
    </html>
  );
}
