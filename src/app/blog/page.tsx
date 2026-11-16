import { createPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/blog";
import { siteImages, type SiteImageKey } from "@/lib/images";
import { serviceAreas } from "@/lib/areas";

export const metadata = createPageMetadata({
  title: "Cleaning Tips & Guides",
  description:
    "Expert cleaning advice for Haines City homeowners and businesses. Pricing guides, checklists, and local cleaning tips from Haines City Cleaning.",
  path: "/blog",
  ogImage: "/og/blog.jpg",
  keywords: ["cleaning tips haines city", "house cleaning guide", "haines city cleaning blog"],
});

const POST_IMAGES: Record<string, SiteImageKey> = {
  "airbnb-turnover-time-haines-city": "airbnbBedroom",
  "move-out-cleaning-checklist-haines-city": "moveOut",
  "cost-of-house-cleaning-haines-city": "kitchen",
};

export default function BlogPage() {
  const nearbyCities = serviceAreas.map((area) => area.name).join(", ");

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="section-eyebrow">Resources</p>
        <h1 className="section-title mt-2">Cleaning Tips &amp; Guides</h1>
        <p className="section-subtitle">
          Practical advice for homeowners and businesses in Haines City and Polk County.
        </p>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
          <p>
            Haines City Cleaning publishes these articles for neighbors who want clear local guidance before they
            book—house cleaning prices, deposit-safe move-outs, and Airbnb turnover timing near Haines City and
            Davenport. Every piece is written for Polk County homes: humidity in baths, pollen at entries, pool-deck
            grit, and HOA or gate access that shapes how a visit actually runs.
          </p>
          <p>
            We serve Haines City communities such as Marion Ridge, Cedar Crossings, Covered Bridge, Bradbury Creek,
            Summerview Crossing, and Tarpon Bay, plus nearby cities including {nearbyCities}. If you are comparing
            quotes, start with the cost guide. If you are turning over a short-term rental between guests, use the
            Airbnb timing article. If you are leaving a rental, follow the move-out checklist before the landlord
            walkthrough.
          </p>
          <p>
            These posts complement our service pages for{" "}
            <Link href="/house-cleaning" className="font-semibold text-[#FF7A00] hover:underline">
              house cleaning
            </Link>
            ,{" "}
            <Link href="/move-out-cleaning" className="font-semibold text-[#FF7A00] hover:underline">
              move-out cleaning
            </Link>
            , and{" "}
            <Link href="/airbnb-cleaning" className="font-semibold text-[#FF7A00] hover:underline">
              Airbnb cleaning
            </Link>
            . When you are ready for a number on your address,{" "}
            <Link href="/#booking" className="font-semibold text-[#FF7A00] hover:underline">
              get an instant quote
            </Link>
            . We update guides as local pricing bands and turnover patterns shift—treat dollar ranges as planning
            tools, then confirm with a quote for your home.
          </p>
          <p>
            Prefer neighborhood-specific context? Browse our{" "}
            <Link href="/communities" className="font-semibold text-[#FF7A00] hover:underline">
              Haines City communities
            </Link>{" "}
            and nearby cities such as{" "}
            <Link href="/areas/davenport" className="font-semibold text-[#FF7A00] hover:underline">
              Davenport
            </Link>
            ,{" "}
            <Link href="/areas/winter-haven" className="font-semibold text-[#FF7A00] hover:underline">
              Winter Haven
            </Link>
            , and{" "}
            <Link href="/areas/lakeland" className="font-semibold text-[#FF7A00] hover:underline">
              Lakeland
            </Link>
            . The goal of this hub is simple: help you decide what kind of clean you need, what “good” looks like in
            Polk County, and how to book without surprises.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {blogPosts.map((post) => {
          const imageKey = POST_IMAGES[post.slug] ?? "stagedLiving";
          const img = siteImages[imageKey];
          return (
            <article key={post.slug} className="card card-hover overflow-hidden">
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] bg-slate-100">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </Link>
              <div className="p-6">
                <p className="text-xs font-medium text-slate-500">{post.readTime}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#FF7A00]">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.description}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex text-sm font-semibold text-[#FF7A00] hover:underline"
                >
                  Read article →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
