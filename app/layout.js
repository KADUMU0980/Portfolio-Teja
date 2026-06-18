import { Inter, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Sri Sai Teja Reddy | Frontend Developer",
  description:
    "Portfolio of Sri Sai Teja Reddy — B.Sc CS student, Frontend Developer from India. React, Next.js, Full-Stack.",
  keywords: ["Sri Sai Teja", "portfolio", "frontend developer", "react developer", "next.js", "full stack"],
  authors: [{ name: "Sri Sai Teja Reddy" }],
  creator: "Sri Sai Teja Reddy",
  openGraph: {
    title: "Sri Sai Teja Reddy | Frontend Developer",
    description: "Portfolio showcasing projects, skills, and experience of Sri Sai Teja Reddy.",
    url: "https://your-portfolio.vercel.app",
    siteName: "Sri Sai Teja Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen flex flex-col`}>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1e293b",
                color: "#F9FAFB",
                border: "1px solid rgba(99,102,241,0.3)",
                fontFamily: "var(--font-inter)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
