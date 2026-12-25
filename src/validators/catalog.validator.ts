import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(2).max(80),
  slug: z.string().min(2).max(100).optional(),
  description: z.string().max(300).optional(),
  imageUrl: z.string().url().optional(),
  parentId: z.string().min(1).nullable().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

export const variantInputSchema = z.object({
  sku: z.string().min(2).max(64),
  name: z.string().min(1).max(120),
  price: z.coerce.number().int().positive(),
  compareAtPrice: z.coerce.number().int().positive().nullable().optional(),
  stock: z.coerce.number().int().min(0).default(25),
  attributes: z.record(z.string()).default({}),
});

export const createProductSchema = z.object({
  name: z.string().min(2).max(160),
  slug: z.string().min(2).max(180).optional(),
  shortDescription: z.string().max(320).optional(),
  description: z.string().min(5),
  images: z.array(z.string().url()).min(1),
  categoryId: z.string().min(1),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  variants: z.array(variantInputSchema).min(1),
});

export const updateProductSchema = z.object({
  name: z.string().min(2).max(160).optional(),
  shortDescription: z.string().max(320).optional(),
  description: z.string().min(5).optional(),
  images: z.array(z.string().url()).min(1).optional(),
  categoryId: z.string().min(1).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const productQuerySchema = z.object({
  category: z.string().optional(),
  subcategory: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "newest"]).default("featured"),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});
