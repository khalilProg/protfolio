import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { PageLayout } from "@/components/page-layout"
import { ThemeProvider } from "@/components/theme-provider"
import { profile } from "@/lib/data"
import "./globals.css"

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--portfolio-sans",
  weight: "400 700",
  display: "swap",
})
const bricolageGrotesque = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  variable: "--portfolio-heading",
  weight: "200 800",
  display: "swap",
})
const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  variable: "--portfolio-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
})

const title = `${profile.name} — ${profile.title}`
const description = "Software Engineering student at ESPRIT passionate about building modern applications, exploring Linux systems, and growing into Cloud and DevOps engineering."
const portrait = { url: profile.image, alt: `Portrait of ${profile.name}` }

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: profile.name,
    images: [portrait],
  },
  twitter: { card: "summary", title, description, images: [portrait] },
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
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${bricolageGrotesque.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <PageLayout>{children}</PageLayout>
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
