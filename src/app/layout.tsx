import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from '@/components/providers/auth-provider'
import { Toaster } from '@/components/ui/sonner'
import { Toaster as HotToaster } from 'react-hot-toast';
import { PaymentProvider } from "@/components/providers/payment-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryProvider } from "@/components/providers/query-provider";
import { TRPCReactProvider } from "@/trpc/react";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kisna Reward Card System",
  description: "Digital loyalty and billing platform for local marts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* <QueryProvider> */}

        <AuthProvider>
          <TRPCReactProvider>
            <TooltipProvider>
              <PaymentProvider>
                {children}
                <Toaster />
                <HotToaster
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    style: {
                      background: '#363636',
                      color: '#fff',
                    },
                  }}
                />
                <Analytics />
              </PaymentProvider>
            </TooltipProvider>
          </TRPCReactProvider>
        </AuthProvider>

        {/* </QueryProvider> */}
      </body>
    </html>
  );
}
