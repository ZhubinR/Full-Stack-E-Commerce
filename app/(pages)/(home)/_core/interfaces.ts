export interface SanitizedBrands {
  id: string;
  title: string;
  googleTitle: string | null;
  description: string;
  slug: string;
  thumbnail: string | null;
  createdAt: Date;
  updatedAt: Date;
  isPublished: boolean;
}
