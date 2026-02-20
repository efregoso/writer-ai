import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../style/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Writer AI",
  description: "Your AI Beta Reader",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
	   <head>
        <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
        <title>Writer.AI</title>
        <meta name="description" content="Welcome to Writer.AI" />
      </head>
      <body>
        <div id="root">{ children }</div>
      </body>
    </html>
  );
}
