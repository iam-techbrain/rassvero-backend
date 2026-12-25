import { HTTP_STATUS } from "../constants/httpStatus.js";
import {
  catalogRepository,
  ProductFilterParams,
} from "../repositories/catalog.repository.js";
import { ApiError } from "../utils/ApiError.js";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface CreateCategoryInput {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  parentId?: string | null;
}

export interface CreateProductInput {
  name: string;
  slug?: string;
  shortDescription?: string;
  description: string;
  images: string[];
  categoryId: string;
  isFeatured?: boolean;
  isActive?: boolean;
  variants: Array<{
    sku: string;
    name: string;
    price: number;
    compareAtPrice?: number | null;
    stock: number;
    attributes: Record<string, string>;
  }>;
}

export class CatalogService {
  async listCategories() {
    return catalogRepository.findAllCategories();
  }

  async createCategory(input: CreateCategoryInput) {
    const slug = input.slug ? toSlug(input.slug) : toSlug(input.name);
    if (input.parentId) {
      const parent = await catalogRepository.findCategoryByIdOrSlug(input.parentId);
      if (!parent) {
        throw new ApiError(HTTP_STATUS.NOT_FOUND, "Parent category not found");
      }
    }

    return catalogRepository.createCategory({
      name: input.name,
      slug,
      description: input.description,
      imageUrl: input.imageUrl,
      ...(input.parentId ? { parent: { connect: { id: input.parentId } } } : {}),
    });
  }

  async updateCategory(id: string, input: Partial<CreateCategoryInput>) {
    const existing = await catalogRepository.findCategoryByIdOrSlug(id);
    if (!existing) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Category not found");
    }

    return catalogRepository.updateCategory(existing.id, {
      ...(input.name ? { name: input.name } : {}),
      ...(input.slug ? { slug: toSlug(input.slug) } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.imageUrl !== undefined ? { imageUrl: input.imageUrl } : {}),
    });
  }

  async listProducts(params: ProductFilterParams) {
    const { items, total } = await catalogRepository.findProducts(params);
    return {
      items,
      meta: {
        page: params.page,
        limit: params.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / params.limit)),
      },
    };
  }

  async getProduct(idOrSlug: string) {
    const product = await catalogRepository.findProductByIdOrSlug(idOrSlug);
    if (!product) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Product not found");
    }
    return product;
  }

  async createProduct(input: CreateProductInput) {
    const category = await catalogRepository.findCategoryByIdOrSlug(input.categoryId);
    if (!category) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Category not found");
    }

    const slug = input.slug ? toSlug(input.slug) : toSlug(input.name);

    return catalogRepository.createProduct({
      name: input.name,
      slug,
      shortDescription: input.shortDescription,
      description: input.description,
      images: input.images,
      isFeatured: input.isFeatured ?? false,
      isActive: input.isActive ?? true,
      category: { connect: { id: category.id } },
      variants: {
        create: input.variants.map((v) => ({
          sku: v.sku,
          name: v.name,
          price: v.price,
          compareAtPrice: v.compareAtPrice ?? null,
          stock: v.stock,
          attributes: v.attributes,
        })),
      },
    });
  }

  async updateProduct(id: string, input: Partial<CreateProductInput>) {
    const existing = await catalogRepository.findProductByIdOrSlug(id);
    if (!existing) {
      throw new ApiError(HTTP_STATUS.NOT_FOUND, "Product not found");
    }

    return catalogRepository.updateProduct(existing.id, {
      ...(input.name ? { name: input.name } : {}),
      ...(input.shortDescription !== undefined
        ? { shortDescription: input.shortDescription }
        : {}),
      ...(input.description ? { description: input.description } : {}),
      ...(input.images ? { images: input.images } : {}),
      ...(input.isFeatured !== undefined ? { isFeatured: input.isFeatured } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      ...(input.categoryId
        ? { category: { connect: { id: input.categoryId } } }
        : {}),
    });
  }
}

export const catalogService = new CatalogService();
