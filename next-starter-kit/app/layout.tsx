import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Playground | Okito",
  description: "Test the Okito payment flow in a simple environment. Secure Solana payment testing powered by Okito.",
  keywords: ["solana", "payments", "crypto", "playground", "testing", "web3", "blockchain"],
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/Okito-icon.png', type: 'image/png' }
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://playground.okito.dev',
    siteName: 'Okito',
    title: 'Playground | Okito',
    description: 'Test the Okito payment flow in a simple environment. Secure Solana payment testing powered by Okito.',
    images: [
      {
        url: 'https://i7r9sp1sl1.ufs.sh/f/e6Jhr3XgmSqYlnp432Spy5UQHIDaN0kjvr4Wcdiz7l9J3Vns',
        width: 1200,
        height: 630,
        alt: 'Okito - Solana Payment Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@OkitoLabs',
    creator: '@OkitoLabs',
    title: 'Playground | Okito',
    description: 'Test the Okito payment flow in a simple environment. Secure Solana payment testing powered by Okito.',
    images: ['https://i7r9sp1sl1.ufs.sh/f/e6Jhr3XgmSqYlnp432Spy5UQHIDaN0kjvr4Wcdiz7l9J3Vns'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
            <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
        {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
