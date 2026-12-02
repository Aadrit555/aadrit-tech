import type { Metadata } from "next";
import GalleryView from "@/components/gallery/GalleryView";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery | Aadrit",
  description: "Visual gallery of builds, events, and snapshots by Aadrit.",
  alternates: {
    canonical: "https://aadrit.space/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryView images={galleryImages} />;
}
