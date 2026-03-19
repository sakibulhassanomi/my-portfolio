import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Md. Sakibul Hassan Omi | Research Executive",
  description: "Portfolio of Md. Sakibul Hassan Omi, specializing in Deep Learning & NLP.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} text-white antialiased`}>
        {/* New Tech Grid Background */}
        <div className="fixed inset-0 -z-20 bg-[#050505]" />
        <div className="fixed inset-0 -z-10 opacity-[0.03] bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:2rem_2rem]" />
        
        {children}
      </body>
    </html>
  );
}