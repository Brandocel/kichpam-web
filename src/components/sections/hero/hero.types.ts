export type HeroSlideMedia = {
  id: string;
  url: string;        // "/uploads/....webp"
  mimeType: string;
  isActive: boolean;
};

export type HeroSlideItem = {
  id: string;
  order: number;
  isActive: boolean;
  title: string;
  subtitle?: string;
  linkUrl?: string;
  linkText?: string;
  altText?: string;
  media: HeroSlideMedia;
};

export type HeroSlidesResponse = {
  success: boolean;
  message: string;
  data: HeroSlideItem[];
};
