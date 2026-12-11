import React from "react";
import NotFound from "@/components/NotFound/NotFound";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 Page",
  description: "This page doesn\'t exist",
  openGraph: {
    title: "404 Page",
    description: "This page doesn\'t exist",
    url: "/",
    siteName: "NoteHub",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub",
      },
    ],
    type: "article",
  },
};

const NotFoundPage = () => <NotFound />;

export default NotFoundPage;
