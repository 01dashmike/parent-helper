import { Suspense } from "react";
import { Metadata } from "next";
import CategoryRail from "@/components/search/CategoryRail";
import QuickFilters from "@/components/search/QuickFilters";
import ResultsSplit from "@/components/search/ResultsSplit";
import SearchBarSticky from "@/components/search/SearchBarSticky";
import ComingSoonBanner from "@/components/ComingSoonBanner";
// SearchResultsSchema component removed - structured data handled elsewhere

export const dynamic = "force-dynamic";
export const revalidate = 60; // ISR: revalidate every 60 seconds for popular searches

// Static metadata for search page
export function generateMetadata(): Metadata {
  const title = "Find baby & toddler classes near you | Parent Helper";
  const description = "Search and compare local baby and toddler classes, groups, and activities.";

  const siteName = "Parent Helper";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://parenthelper.co.uk";
  const ogImage = `${baseUrl}/images/og-search.jpg`;

  return {
    title,
    description,
    keywords: [
      "baby classes",
      "toddler classes",
      "sensory classes",
      "music classes",
      "yoga for babies",
      "parent and baby",
    ],
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_GB",
      url: `${baseUrl}/search`,
      siteName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "Find baby and toddler classes near you",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@parenthelper",
    },
    alternates: {
      canonical: `${baseUrl}/search`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function SearchPage() {
  return (
    <div className="bg-cream text-charcoal min-h-screen">
      {/* JSON-LD Structured Data - handled in component */}
      
      {/* Coming soon banner */}
      <div className="pt-24 md:pt-32 pb-4">
        <ComingSoonBanner />
      </div>
      
      {/* Sticky search bar - critical for LCP */}
      <Suspense fallback={<div className="h-20 border-b border-sage/20 bg-cream animate-pulse" />}>
        <SearchBarSticky />
      </Suspense>
      
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {/* Category rail with branded skeleton */}
        <Suspense fallback={
          <div className="flex gap-2 overflow-x-auto py-2">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-10 w-24 shrink-0 rounded-full bg-white/60 animate-pulse" />
            ))}
          </div>
        }>
          <CategoryRail />
        </Suspense>
        
        {/* Quick filters with branded skeleton */}
        <div className="rounded-2xl border border-sage/20 bg-white/70 p-4">
          <Suspense fallback={
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-10 rounded-lg bg-cream/60 animate-pulse" />
              ))}
            </div>
          }>
            <QuickFilters />
          </Suspense>
        </div>
        
        {/* Results split view with branded skeleton */}
        <Suspense fallback={
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 rounded-2xl border border-sage/20 bg-white/60 animate-pulse" />
              ))}
            </div>
            <div className="h-[60vh] rounded-2xl border border-sage/20 bg-white/60 animate-pulse" />
          </div>
        }>
          <ResultsSplit results={[]} />
        </Suspense>
      </div>
    </div>
  );
}
