import type { Metadata } from "next";
import { Space_Grotesk, DM_Mono } from "next/font/google";

import "@/styles/globals.css";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";
import { WebVitals } from "./_components/web-vitals";

// Display + body: geometric grotesk. Utility/mono: DM Mono (ticket/terminal feel).
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${dmMono.variable}`}>
        <WebVitals />
        {children}
      </body>
    </html>
  );
}
