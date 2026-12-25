import { Prisma } from "@prisma/client";
import { prisma } from "../config/db.js";

export interface ProductFilterParams {
  category?: string;
  subcategory?: string;
  search?: string;
  sort: "featured" | "price-asc" | "price-desc" | "newest";
  page: number;
  limit: number;
}

export class CatalogRepository {
  async findAllCategories() {
    return prisma.category.findMany({
      where: { parentId: null },
      include: {
        children: {
          orderBy: { name: "asc" },
          include: {
            _count: { select: { products: true } },
          },
        },
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    });
  }

  async findCategoryByIdOrSlug(idOrSlug: string) {
    return prisma.category.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        children: true,
        parent: true,
      },
    });
  }

  async createCategory(data: Prisma.CategoryCreateInput) {
    return prisma.category.create({
      data,
      include: { children: true, parent: true },
    });
  }

  async updateCategory(id: string, data: Prisma.CategoryUpdateInput) {
    return prisma.category.update({
      where: { id },
      data,
      include: { children: true, parent: true },
    });
  }

  async findProducts(params: ProductFilterParams) {
    const where: Prisma.ProductWhereInput = {
      isActive: true,
    };

    if (params.subcategory) {
      where.category = { slug: params.subcategory };
    } else if (params.category && params.category !== "all") {
      where.category = {
        OR: [
          { slug: params.category },
          { parent: { slug: params.category } },
        ],
      };
    }

    if (params.search) {
      const q = params.search.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { shortDescription: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ];
    }

    const skip = (params.page - 1) * params.limit;

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: {
            include: { parent: true },
          },
          variants: {
            where: { isActive: true },
            orderBy: { price: "asc" },
          },
        },
        orderBy:
          params.sort === "newest"
            ? { createdAt: "desc" }
            : [{ isFeatured: "desc" }, { createdAt: "desc" }],
        skip,
        take: params.limit,
      }),
      prisma.product.count({ where }),
    ]);

    const sortedItems = [...items];
    if (params.sort === "price-asc") {
      sortedItems.sort(
        (a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0)
      );
    } else if (params.sort === "price-desc") {
      sortedItems.sort(
        (a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0)
      );
    }

    return { items: sortedItems, total };
  }

  async findProductByIdOrSlug(idOrSlug: string) {
    return prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        category: { include: { parent: true } },
        variants: { orderBy: { price: "asc" } },
        reviews: {
          include: { user: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  async createProduct(data: Prisma.ProductCreateInput) {
    return prisma.product.create({
      data,
      include: {
        category: { include: { parent: true } },
        variants: true,
      },
    });
  }

  async updateProduct(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({
      where: { id },
      data,
      include: {
        category: { include: { parent: true } },
        variants: true,
      },
    });
  }
}

export const catalogRepository = new CatalogRepository();
