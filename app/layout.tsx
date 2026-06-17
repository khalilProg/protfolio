import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Geist_Mono, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] })
const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
})
const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
})

const siteUrl = "https://mohamed-khalil-boujemaa.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mohamed Khalil Boujemaa — Full-Stack Developer & DevOps Enthusiast",
  description:
    "Software Engineering student at ESPRIT passionate about building modern applications, exploring Linux systems, and growing into Cloud and DevOps engineering.",
  keywords: [
    "Mohamed Khalil Boujemaa",
    "Software Engineer",
    "Full-Stack Developer",
    "DevOps",
    "Cloud Engineer",
    "Next.js",
    "Linux",
    "ESPRIT",
    "Tunisia",
  ],
  authors: [{ name: "Mohamed Khalil Boujemaa" }],
  creator: "Mohamed Khalil Boujemaa",
  generator: "v0.app",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Mohamed Khalil Boujemaa — Full-Stack Developer & DevOps Enthusiast",
    description:
      "Software Engineering student passionate about building modern applications, Linux systems, Cloud and DevOps engineering.",
    siteName: "Mohamed Khalil Boujemaa",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Khalil Boujemaa — Full-Stack Developer & DevOps Enthusiast",
    description:
      "Software Engineering student passionate about building modern applications, Linux systems, Cloud and DevOps engineering.",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1018" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
