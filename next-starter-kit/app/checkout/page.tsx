"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate payment verification check
    // In a real app, this would check against your backend/database
    const checkPaymentStatus = async () => {
      try {
        // Get session ID from URL params or localStorage
        const urlParams = new URLSearchParams(window.location.search);
        const sessionId = urlParams.get('sessionId') || localStorage.getItem('okito_session_id');
        
        if (sessionId) {
          // In a real implementation, you would verify the payment status
          // with your backend using the session ID
          
          // Simulate API call delay
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          // For demo purposes, assume payment is successful if session exists
          setIsVerified(true);
        } else {
          setIsVerified(false);
        }
      } catch (error) {
        console.error('Payment verification failed:', error);
        setIsVerified(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkPaymentStatus();
  }, []);

  if (isLoading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="minimal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#minimal-grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
          <div className="minimal-card rounded-2xl p-8 max-w-md w-full text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold mb-2">Verifying Payment</h2>
            <p className="text-sm text-muted-foreground">Please wait while we confirm your payment...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="minimal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#minimal-grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
          <div className="minimal-card rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground mb-6">
              This content is only available to users who have completed payment.
            </p>
            
            <div className="space-y-3">
              <Link 
                href="/"
                className="crypto-base inline-flex items-center justify-center px-6 py-3 text-sm font-medium hover:scale-105 transition-all duration-300 w-full"
              >
                <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </Link>
              
              <Link 
                href="/"
                className="subtle-button inline-flex items-center justify-center px-6 py-3 text-sm font-medium hover:scale-105 transition-all duration-300 w-full"
              >
                <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                Complete Payment
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="minimal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#minimal-grid)" />
        </svg>

        {/* Floating Elements */}
        <div className="absolute top-1/4 right-1/4 animate-float">
          <svg width="40" height="40" viewBox="0 0 40 40" className="opacity-10">
            <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.3"/>
          </svg>
        </div>
        
        <div className="absolute bottom-1/4 left-1/4 animate-float" style={{animationDelay: '2s'}}>
          <svg width="32" height="32" viewBox="0 0 32 32" className="opacity-8">
            <rect x="8" y="8" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1"/>
            <rect x="12" y="12" width="8" height="8" fill="currentColor" opacity="0.2"/>
          </svg>
        </div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="crypto-base p-6 m-6 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text-updated">Premium Access</h1>
                <p className="text-sm text-muted-foreground">Welcome to your exclusive content</p>
              </div>
            </div>
            
            <Link 
              href="/"
              className="subtle-button inline-flex items-center px-4 py-2 text-sm font-medium hover:scale-105 transition-all duration-300"
            >
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 pb-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Success Message */}
            <div className="crypto-base rounded-2xl p-6 border-l-4 border-primary">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold mb-1">Payment Successful!</h2>
                  <p className="text-muted-foreground">
                    Thank you for your purchase. You now have access to all premium features.
                  </p>
                </div>
              </div>
            </div>

            {/* Premium Features Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Feature 1 */}
              <div className="minimal-card rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-chart-1/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold">Lightning Fast</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Experience blazing fast performance with our optimized infrastructure.
                </p>
                <div className="flex items-center text-sm text-chart-1">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Premium Feature
                </div>
              </div>

              {/* Feature 2 */}
              <div className="minimal-card rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-chart-2/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold">Secure Access</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Bank-level security with end-to-end encryption for all your data.
                </p>
                <div className="flex items-center text-sm text-chart-2">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Premium Feature
                </div>
              </div>

              {/* Feature 3 */}
              <div className="minimal-card rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-chart-3/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold">Advanced Analytics</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Get detailed insights and analytics to optimize your workflow.
                </p>
                <div className="flex items-center text-sm text-chart-3">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Premium Feature
                </div>
              </div>

              {/* Feature 4 */}
              <div className="minimal-card rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-chart-4/10 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-chart-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold">Priority Support</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  24/7 priority support with dedicated account managers.
                </p>
                <div className="flex items-center text-sm text-chart-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Premium Feature
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="crypto-base rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold gradient-text-updated mb-4">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                You now have access to all premium features. Explore the full potential of our platform 
                and take your productivity to the next level.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="crypto-glass-static px-8 py-4 text-base font-semibold rounded-xl hover:scale-105 transition-all duration-300">
                  Explore Dashboard
                </button>
                <button className="subtle-button px-8 py-4 text-base font-semibold rounded-xl hover:scale-105 transition-all duration-300">
                  View Documentation
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
