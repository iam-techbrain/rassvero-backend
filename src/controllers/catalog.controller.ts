import { Request, Response } from "express";
import { catalogService } from "../services/catalog.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ProductFilterParams } from "../repositories/catalog.repository.js";

export const listCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await catalogService.listCategories();
  ApiResponse.ok(res, "Categories fetched successfully", categories);
});

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await catalogService.createCategory(req.body);
  ApiResponse.created(res, "Category created successfully", category);
});

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await catalogService.updateCategory(String(req.params.id), req.body);
  ApiResponse.ok(res, "Category updated successfully", category);
});

export const listProducts = asyncHandler(async (req: Request, res: Response) => {
  const query = req.query as unknown as ProductFilterParams;
  const result = await catalogService.listProducts({
    category: query.category,
    subcategory: query.subcategory,
    search: query.search,
    sort: query.sort ?? "featured",
    page: Number(query.page ?? 1),
    limit: Number(query.limit ?? 25),
  });

  ApiResponse.ok(res, "Products fetched successfully", result.items, result.meta);
});

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await catalogService.getProduct(String(req.params.idOrSlug));
  ApiResponse.ok(res, "Product fetched successfully", product);
});

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await catalogService.createProduct(req.body);
  ApiResponse.created(res, "Product created successfully", product);
});

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await catalogService.updateProduct(String(req.params.id), req.body);
  ApiResponse.ok(res, "Product updated successfully", product);
});
