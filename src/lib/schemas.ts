import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(10).max(200),
});

export const articleSchema = z.object({
  title: z.string().trim().min(4).max(120),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(140)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a URL-safe slug such as intensive-driving-course-northampton"),
  excerpt: z.string().trim().min(20).max(220),
  body: z.string().trim().min(80).max(30000),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  featuredImage: z.string().trim().url().optional().or(z.literal("")),
  published: z.boolean().default(false),
  publishedAt: z.string().datetime().optional().or(z.literal("")),
});

export const galleryImageSchema = z.object({
  title: z.string().trim().min(3).max(120),
  alt: z.string().trim().min(8).max(180),
  imageUrl: z.string().trim().url(),
  publicId: z.string().trim().max(220).optional().or(z.literal("")),
  category: z.string().trim().min(2).max(80),
  published: z.boolean().default(true),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  postcode: z.string().trim().max(12).optional().or(z.literal("")),
  lessonType: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(1500),
  company: z.string().max(0).optional().or(z.literal("")),
});

export const uploadRules = {
  maxSizeBytes: 4 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
};
