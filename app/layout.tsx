import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import { links, profile } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Saul Pellot Vendrell · Senior Software Engineer",
    template: "%s",
  },
  description:
    "Senior software engineer in New Haven, Connecticut. Full-stack web apps, e-commerce, and custom platforms, with applied AI when a product needs it.",
  authors: [{ name: profile.name, url: links[1].href }],
  openGraph: {
    title: "Saul Pellot Vendrell · Senior Software Engineer",
    description:
      "Full-stack web apps, e-commerce, and custom platforms. Based in New Haven, Connecticut.",
    type: "profile",
    firstName: "Saul",
    lastName: "Pellot Vendrell",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Saul Pellot Vendrell · Senior Software Engineer",
    description: "Full-stack web apps, e-commerce, and custom platforms.",
  },
};

export const viewport: Viewport = {
  themeColor: "#161c18",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Haven",
    addressRegion: "CT",
    addressCountry: "US",
  },
  sameAs: links.filter((item) => item.external).map((item) => item.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        {children}
      </body>
    </html>
  );
}
