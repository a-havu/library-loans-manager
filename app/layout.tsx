import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const promptSans = Prompt({
  variable: "--font-prompt-sans",
  subsets: ["latin"],
  weight: ["300", "400", "700"]
});

export const metadata: Metadata = {
  title: "Library loans manager <3",
  description: "Manage your library loans",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${promptSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
