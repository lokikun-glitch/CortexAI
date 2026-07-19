import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CortexAI – Smart Context-Aware AI Assistant",
  description:
    "CortexAI is a smart, context-aware AI assistant with an intelligent decision engine that understands intent, remembers context, and generates safe, relevant responses.",
  keywords: ["AI", "assistant", "CortexAI", "chatbot", "context-aware", "intelligent"],
  openGraph: {
    title: "CortexAI – Smart Context-Aware AI Assistant",
    description: "An intelligent AI assistant with a decision engine that routes your requests optimally.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b1020]">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(17, 24, 39, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(16px)',
              color: '#f0f4ff',
              borderRadius: '14px',
              fontSize: '13px',
              fontFamily: 'var(--font-geist-sans)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
            },
            duration: 3000,
          }}
        />
      </body>
    </html>
  );
}
