"use client";

import { BuyButton } from "@okito/core/react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Minimal Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle Grid Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="minimal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#minimal-grid)" />
        </svg>

        {/* Single Floating Element */}
        <div className="absolute top-1/4 right-1/4 animate-float">
          <svg width="40" height="40" viewBox="0 0 40 40" className="opacity-10">
            <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.3"/>
          </svg>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20 space-y-8">
        {/* Devnet Info Bar */}
        <a
          href="https://faucet.circle.com"
          target="_blank"
          rel="noopener noreferrer"
          className="crypto-base rounded-xl p-4 max-w-2xl w-full border-l-4 border-primary hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="w-5 h-5 text-primary group-hover:text-primary/80 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">Devnet Environment</h3>
              <p className="text-sm text-muted-foreground">
                This playground runs on Solana Devnet. Click here to get devnet USDC from Circle Faucet.
              </p>
            </div>
            <div className="flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </div>
        </a>

        {/* Buy Button Section */}
        <div className="minimal-card rounded-2xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold gradient-text-updated mb-2">Okito Playground</h1>
            <p className="text-sm text-muted-foreground">Test the payment flow</p>
          </div>
          
          <div className="flex justify-center">
            <BuyButton
              config={{
                backendUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/okito`,
                callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
                products: [
                  { name: "Test Product", price: 0.1 },
                ],
              }}
              className="crypto-glass-static  px-8 py-4 text-base font-semibold rounded-xl "
              size="lg"
              label="Test Payment"
            />
          </div>
        </div>

        {/* Links Section */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://docs.okito.dev/core"
            target="_blank"
            rel="noopener noreferrer"
            className="subtle-button inline-flex items-center px-6 py-3 text-sm font-medium hover:scale-105 transition-all duration-300"
          >
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Documentation
          </a>
          
          <a
            href="https://github.com/Absterrg0/okito-playground"
            target="_blank"
            rel="noopener noreferrer"
            className="crypto-base inline-flex items-center px-6 py-3 text-sm font-medium hover:scale-105 transition-all duration-300"
          >
            <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
