export interface GalleryImage {
  id: string;
  src: string;
  kind?: "image" | "video";
  alt: string;
  title?: string;
  caption?: string;
  date?: string;
  tag?: string;
  width?: number;
  height?: number;
}

export const GALLERY_BACKGROUND_SRC = "/images/gallery/starry-sky-bg.jpg";

/**
 * Gallery items shown on `/gallery`.
 * To add more photos or clips later: drop files into `public/images/gallery/`
 * and append entries below.
 */
export const galleryImages: GalleryImage[] = [
  { id: "frame-01", src: "/images/gallery/frame-01.jpg", kind: "image", width: 928, height: 696, alt: "Two friends smiling outdoors at night" },
  { id: "frame-02", src: "/images/gallery/frame-02.jpg", kind: "image", width: 739, height: 554, alt: "Group selfie with friends indoors" },
  { id: "frame-03", src: "/images/gallery/frame-03.jpg", kind: "image", width: 739, height: 554, alt: "Three friends smiling in campus room" },
  { id: "frame-04", src: "/images/gallery/frame-04.jpg", kind: "image", width: 597, height: 796, alt: "Pastel yellow facade with greenery on quiet street" },
  { id: "frame-05", src: "/images/gallery/frame-05.jpg", kind: "image", width: 600, height: 796, alt: "Plated avocado toast and greens under warm café light" },
  { id: "frame-06", src: "/images/gallery/frame-06.jpg", kind: "image", width: 559, height: 742, alt: "Two iced coffees on a dark wooden table" },
  { id: "frame-07", src: "/images/gallery/frame-07.jpg", kind: "image", width: 796, height: 597, alt: "Friends in purple caps in Mumbai" },
  { id: "frame-08", src: "/images/gallery/frame-08.jpg", kind: "image", width: 522, height: 928, alt: "Digital camera display previewing friend indoors" },
  { id: "frame-09", src: "/images/gallery/frame-09.jpg", kind: "image", width: 484, height: 554, alt: "High-angle elevator mirror selfie" },
  { id: "frame-10", src: "/images/gallery/frame-10.jpg", kind: "image", width: 1372, height: 634, alt: "Dorm mirror selfie beside sticker-covered cupboard" },
  { id: "frame-11", src: "/images/gallery/frame-11.jpg", kind: "image", width: 1782, height: 506, alt: "White duck perched beside garden fountain" },
  { id: "frame-12", src: "/images/gallery/frame-12.jpg", kind: "image", width: 696, height: 928, alt: "Two friends kayaking through calm mangrove waters" },
  { id: "frame-13", src: "/images/gallery/frame-13.jpg", kind: "image", width: 696, height: 928, alt: "Silhouette standing on coastal rocks at sunset" },
  { id: "frame-14", src: "/images/gallery/frame-14.jpg", kind: "image", width: 796, height: 448, alt: "White chamomile wildflowers in green grass" },
  { id: "frame-15", src: "/images/gallery/frame-15.jpg", kind: "image", width: 557, height: 742, alt: "Evening festival crowd portrait in sunglasses" },
  { id: "frame-16", src: "/images/gallery/frame-16.jpg", kind: "image", width: 696, height: 928, alt: "Dusk shoreline silhouette beside breaking waves" },
  { id: "frame-17", src: "/images/gallery/frame-17.jpg", kind: "image", width: 928, height: 696, alt: "Group standing between weathered brick pillars" },
  { id: "frame-18", src: "/images/gallery/frame-18.jpg", kind: "image", width: 600, height: 796, alt: "Holding certificates in front of faces" },
  { id: "frame-19", src: "/images/gallery/frame-19.jpg", kind: "image", width: 696, height: 837, alt: "Two friends making heart sign by the sea" },
  { id: "frame-20", src: "/images/gallery/frame-20.jpg", kind: "image", width: 597, height: 796, alt: "Wooden ship sculpture under shaded coastal trees" },
  { id: "frame-21", src: "/images/gallery/frame-21.jpg", kind: "image", width: 557, height: 742, alt: "Standing outdoors in straw hat and floral shirt" },
  { id: "frame-22", src: "/images/gallery/frame-22.jpg", kind: "image", width: 1050, height: 1400, alt: "Standing on boat bow wearing orange life vest" },
  { id: "frame-23", src: "/images/gallery/frame-23.jpg", kind: "image", width: 696, height: 928, alt: "Looking back toward camera on coastal rocks at dusk" },
  { id: "frame-24", src: "/images/gallery/frame-24.jpg", kind: "image", width: 796, height: 597, alt: "Moonlit waves rolling along lit shoreline promenade" },
  { id: "frame-25", src: "/images/gallery/frame-25.jpg", kind: "image", width: 418, height: 928, alt: "Meme reaction screenshot" },
  { id: "frame-26", src: "/images/gallery/frame-26.jpg", kind: "image", width: 614, height: 646, alt: "Smiling selfie with younger child in cozy hood" },
  { id: "frame-27", src: "/images/gallery/frame-27.jpg", kind: "image", width: 1372, height: 618, alt: "Laptop lid covered with Red Bull Racing F1 decal" },
  { id: "frame-28", src: "/images/gallery/frame-28.jpg", kind: "image", width: 1372, height: 618, alt: "Close-up of traditional painted portrait artwork" },
  { id: "frame-29", src: "/images/gallery/frame-29.jpg", kind: "image", width: 1372, height: 618, alt: "Street mural along city sidewalk" },
  { id: "frame-30", src: "/images/gallery/frame-30.mp4", kind: "video", tag: "VIDEO", alt: "Short video clip from gallery archive" },
  { id: "frame-31", src: "/images/gallery/frame-31.jpg", kind: "image", width: 1098, height: 494, alt: "Portrait with headphones in dark room" },
  { id: "frame-32", src: "/images/gallery/frame-32.jpg", kind: "image", width: 618, height: 1372, alt: "Mirror selfie in striped shirt and straw hat" },
  { id: "frame-33", src: "/images/gallery/frame-33.jpg", kind: "image", width: 618, height: 1372, alt: "Glowing streetlamp and Pondy signboard at twilight" },
  { id: "frame-34", src: "/images/gallery/frame-34.jpg", kind: "image", width: 1098, height: 494, alt: "Close-up smiling night selfie of two friends" },
  { id: "frame-35", src: "/images/gallery/frame-35.jpg", kind: "image", width: 494, height: 1098, alt: "Night crowd portrait in denim jacket and sunglasses" },
  { id: "frame-36", src: "/images/gallery/frame-36.jpg", kind: "image", width: 494, height: 1098, alt: "Portrait wearing silver headphones" },
  { id: "frame-37", src: "/images/gallery/frame-37.jpg", kind: "image", width: 618, height: 1263, alt: "Mirror selfie indoors" },
  { id: "frame-38", src: "/images/gallery/frame-38.jpg", kind: "image", width: 1098, height: 494, alt: "Outdoor afternoon shot wearing headphones under clear sky" },
];
