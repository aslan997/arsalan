import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://arsalanishaq.dev"),
  title: {
    default: "Muhammad Arsalan Ishaq — Senior Frontend Engineer",
    template: "%s | Muhammad Arsalan Ishaq",
  },
  description:
    "Senior Frontend Engineer with 5+ years building scalable, high-performance web apps with React.js & Next.js. Specialized in UI performance, SSR/SSG, real-time features, and beautiful interfaces.",
  keywords: [
    "Muhammad Arsalan Ishaq",
    "Senior Frontend Engineer",
    "React.js Developer",
    "Next.js Developer",
    "Frontend Developer Pakistan",
    "UI Developer",
    "WebSocket Developer",
    "Redux Toolkit",
    "JavaScript Engineer",
  ],
  authors: [{ name: "Muhammad Arsalan Ishaq", url: "https://arsalanishaq.dev" }],
  creator: "Muhammad Arsalan Ishaq",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arsalanishaq.dev",
    title: "Muhammad Arsalan Ishaq — Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer with 5+ years building scalable, high-performance web apps with React.js & Next.js.",
    siteName: "Muhammad Arsalan Ishaq Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Arsalan Ishaq — Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer with 5+ years building scalable, high-performance web apps with React.js & Next.js.",
    creator: "@arsalanishaq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: {
    canonical: "https://arsalanishaq.dev",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Muhammad Arsalan Ishaq",
              jobTitle: "Senior Frontend Engineer",
              email: "aslanisaq997@gmail.com",
              url: "https://arsalanishaq.dev",
              knowsAbout: ["React.js", "Next.js", "TypeScript", "WebSockets", "Redux Toolkit", "GraphQL"],
              alumniOf: { "@type": "CollegeOrUniversity", name: "Bahria University" },
              worksFor: { "@type": "Organization", name: "Softlinks FZCO" },
              sameAs: [
                "https://www.linkedin.com/in/muhammad-arslan-ishaq-81659b155/",
                "https://github.com/aslan997",
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
