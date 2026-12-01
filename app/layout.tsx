import type { Metadata } from "next";
import "./globals.css";
import { getResumeData } from "@/lib";
import { inter } from "./fonts";

const { name, role } = getResumeData();

export const metadata: Metadata = {
  title: `${name} - ${role}`,
  description: `Resume of ${name}, ${role}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
