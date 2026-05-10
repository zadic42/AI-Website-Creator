import connectDB from "@/lib/mongodb";
import Website from "@/models/Website";
import Template1 from "@/templates/Template1";
import Template2 from "@/templates/Template2";

import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = await params;
  await connectDB();
  const site = await Website.findOne({ slug });

  if (!site) return { title: "Not Found" };

  return {
    title: `${site.businessName} | ${site.category}`,
    description: site.content.seoDescription || site.description,
  };
}

export default async function PublishedSite({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  await connectDB();
  const site = await Website.findOne({ slug });

  if (!site || !site.isPublished) {
    notFound();
  }

  // Choose template based on site.templateId
  if (site.templateId === "template2") {
    return <Template2 site={site} />;
  }
  
  return <Template1 site={site} />;
}

