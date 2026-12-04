import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "@/lib/site-url";
import { GuidePage } from "@/features/guides/components/guide-page";
import { GUIDES, findGuide, toGuidePath } from "@/features/guides/model/guides";

type GuideRouteProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuideRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) {
    return {};
  }

  const path = toGuidePath(guide);
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: path },
    authors: [{ name: guide.authorName, url: `/o-nas#${guide.authorId}` }],
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: path,
      type: "article",
      locale: "pl_PL",
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      authors: [guide.authorName],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function GuideRoute({ params }: GuideRouteProps) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) {
    notFound();
  }

  return <GuidePage guide={guide} />;
}
