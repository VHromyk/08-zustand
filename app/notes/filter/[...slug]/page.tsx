import React from "react";
import NotesClient from "./Notes.client";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const tag = slug[0];

  return {
    title: `Note: ${tag}`,
    description: `Filtered notes by: ${tag}`,
    openGraph: {
      title: `Note: ${tag}`,
      description: `Filtered notes by: ${tag}`,
      url: `https://notehub.com/notes/filter/${tag}`,
      siteName: "NoteHub",
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "tag",
        },
      ],
      type: "article",
    },
  };
}

export default async function FilteredPage({ params }: Props) {
  const { slug } = await params;

  const tag = slug[0] === "all" ? undefined : slug[0];

  return (
    <div>
      <NotesClient tag={tag} />
    </div>
  );
}
