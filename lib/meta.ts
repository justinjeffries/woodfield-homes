import type { Metadata } from "next";
import { photos } from "@/lib/images";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: photos.sage.src,
          width: photos.sage.width,
          height: photos.sage.height,
          alt: photos.sage.alt,
        },
      ],
    },
  };
}
