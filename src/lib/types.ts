import type { ObjectId } from "mongodb";

export type AdminUser = {
  _id?: ObjectId;
  email: string;
  name: string;
  passwordHash: string;
  role: "admin";
  createdAt: Date;
  updatedAt: Date;
};

export type Article = {
  _id?: ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  html: string;
  category: string;
  tags: string[];
  featuredImage?: string;
  published: boolean;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
};

export type GalleryImage = {
  _id?: ObjectId;
  title: string;
  alt: string;
  imageUrl: string;
  publicId?: string;
  category: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type ContactMessage = {
  _id?: ObjectId;
  name: string;
  email: string;
  phone?: string;
  postcode?: string;
  lessonType?: string;
  message: string;
  ipHash: string;
  createdAt: Date;
  status: "new" | "read" | "archived";
};

export type DrivingLesson = {
  _id?: ObjectId;
  title: string;
  slug: string;
  summary: string;
  priceFrom: number;
  durationMinutes: number;
  active: boolean;
  order: number;
};
