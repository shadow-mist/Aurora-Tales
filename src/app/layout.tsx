"use client";

import AuthButtons from "@/components/AuthButtons";
import OAuthProvider from "@/providers/OAuthProvider";
import PromptContextProvider from "@/providers/PromptContextProvider";
import { ApolloProvider } from "@apollo/client";
import { Inter, Playfair_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/aurora-tales-transparent.png";
import client from "../lib/apolloClient";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans dark antialiased`}>
        <OAuthProvider>
          <PromptContextProvider>
            <ApolloProvider client={client}>
              <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-stone-800 bg-stone-950/80 px-6 py-3 backdrop-blur-sm">
                <Link href="/" className="w-16">
                  <Image
                    src={logo}
                    alt="aurora_tales_logo"
                    className="h-full w-full object-cover"
                  />
                </Link>
                <ul className="flex items-center gap-6 text-sm text-stone-400">
                  <li>
                    <Link href="/generate" className="transition-colors hover:text-amber-400">
                      Generate
                    </Link>
                  </li>
                  <li>
                    <Link href="/library" className="transition-colors hover:text-amber-400">
                      Library
                    </Link>
                  </li>
                  <li>
                    <AuthButtons />
                  </li>
                </ul>
              </nav>
              <section className="flex w-full flex-col items-center justify-center">
                {children}
              </section>
            </ApolloProvider>
          </PromptContextProvider>
        </OAuthProvider>
      </body>
    </html>
  );
}
