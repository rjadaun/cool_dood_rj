import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import { serif, sans } from "./fonts";
import { getSettings } from "@/lib/queries/settings";
import { buildMetadata } from "@/lib/seo";
import { Analytics } from "@/components/shared/analytics";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata();
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K9CGN56Z"
          strategy="beforeInteractive"
        />
        <Script id="google-tag-initialization" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "0",
              border: "1px solid rgba(11,11,12,0.1)",
              fontFamily: "var(--font-sans)",
            },
          }}
        />
        {settings.gaId ? <Analytics gaId={settings.gaId} /> : null}
      </body>
    </html>
  );
}
