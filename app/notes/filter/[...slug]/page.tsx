import React from "react";
import NotesClient from "./Notes.client";

interface FilteredPageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function FilteredPage({ params }: FilteredPageProps) {
  const { slug } = await params;

  const tag = slug[0] === "all" ? undefined : slug[0];

  return (
    <div>
      <NotesClient tag={tag} />
    </div>
  );
}
