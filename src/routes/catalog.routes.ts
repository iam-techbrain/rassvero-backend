import { Router } from "express";
import { ROLES } from "../constants/roles.js";
import * as catalogController from "../controllers/catalog.controller.js";
import { authenticate } from "../middlewares/auth.js";
import { authorize } from "../middlewares/rbac.js";
import { validate } from "../middlewares/validate.js";
import {
  createCategorySchema,
  createProductSchema,
  productQuerySchema,
  updateCategorySchema,
  updateProductSchema,
} from "../validators/catalog.validator.js";

const router = Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: List all categories with nested subcategories
 *     tags: [Catalog]
 *     responses:
 *       200:
 *         description: Nested categories fetched successfully
 */
router.get("/categories", catalogController.listCategories);

router.post(
  "/categories",
  authenticate,
  authorize(ROLES.ADMIN),
  validate({ body: createCategorySchema }),
  catalogController.createCategory
);

router.patch(
  "/categories/:id",
  authenticate,
  authorize(ROLES.ADMIN),
  validate({ body: updateCategorySchema }),
  catalogController.updateCategory
);

/**
 * @swagger
 * /products:
 *   get:
 *     summary: List products with category, subcategory, search, sort & pagination
 *     tags: [Catalog]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: subcategory
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 25
 *     responses:
 *       200:
 *         description: Products fetched successfully
 */
router.get(
  "/products",
  validate({ query: productQuerySchema }),
  catalogController.listProducts
);

router.get("/products/:idOrSlug", catalogController.getProduct);

router.post(
  "/products",
  authenticate,
  authorize(ROLES.ADMIN),
  validate({ body: createProductSchema }),
  catalogController.createProduct
);

router.patch(
  "/products/:id",
  authenticate,
  authorize(ROLES.ADMIN),
  validate({ body: updateProductSchema }),
  catalogController.updateProduct
);

export default router;
