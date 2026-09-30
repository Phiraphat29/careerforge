import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "CareerForge",
  description:
    "CareerForge is a platform for mocking interview for improving your interview skills.",
  icons: [
    {
      rel: "icon",
      media: "(prefers-color-scheme: light)",
      type: "image/svg+xml",
      url: "/icon-light.svg",
    },
    {
      rel: "icon",
      media: "(prefers-color-scheme: dark)",
      type: "image/svg+xml",
      url: "/icon-dark.svg",
    },
  ],
};

import { Providers } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSansThai.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          src="https://kit.fontawesome.com/2d05e739d6.js"
          crossOrigin="anonymous"
        />
        <meta name="apple-mobile-web-app-title" content="CareerForge" />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
