import { Router } from "express";
import { db, productsTable, categoriesTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
} from "@workspace/api-zod";
import { eq, ilike, or, sql, and } from "drizzle-orm";

const router = Router();

router.get("/products", async (req, res) => {
  const parseResult = ListProductsQueryParams.safeParse(req.query);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid query params" });
    return;
  }
  const { category, search, featured, limit = 20, offset = 0 } = parseResult.data;

  const conditions = [];

  if (category) {
    const cat = await db
      .select({ id: categoriesTable.id })
      .from(categoriesTable)
      .where(eq(categoriesTable.slug, category))
      .limit(1);
    if (cat.length > 0) {
      conditions.push(eq(productsTable.categoryId, cat[0].id));
    }
  }

  if (featured !== undefined) {
    conditions.push(eq(productsTable.featured, featured));
  }

  if (search) {
    conditions.push(
      or(
        ilike(productsTable.name, `%${search}%`),
        ilike(productsTable.description, `%${search}%`)
      )!
    );
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const [products, totalResult] = await Promise.all([
    db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        slug: productsTable.slug,
        description: productsTable.description,
        price: productsTable.price,
        imageUrl: productsTable.imageUrl,
        categoryId: productsTable.categoryId,
        categoryName: categoriesTable.name,
        categorySlug: categoriesTable.slug,
        sustainabilityTags: productsTable.sustainabilityTags,
        certifications: productsTable.certifications,
        featured: productsTable.featured,
        inStock: productsTable.inStock,
        carbonFootprint: productsTable.carbonFootprint,
        origin: productsTable.origin,
        createdAt: productsTable.createdAt,
      })
      .from(productsTable)
      .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
      .where(whereClause)
      .limit(limit)
      .offset(offset),
    db
      .select({ count: sql<number>`count(*)` })
      .from(productsTable)
      .where(whereClause),
  ]);

  res.json({
    products: products.map((p) => ({
      ...p,
      price: parseFloat(p.price as unknown as string),
    })),
    total: Number(totalResult[0].count),
  });
});

router.post("/products", async (req, res) => {
  const parseResult = CreateProductBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid body" });
    return;
  }

  const [product] = await db
    .insert(productsTable)
    .values({
      ...parseResult.data,
      price: String(parseResult.data.price),
    })
    .returning();

  const category = await db
    .select()
    .from(categoriesTable)
    .where(eq(categoriesTable.id, product.categoryId))
    .limit(1);

  res.status(201).json({
    ...product,
    price: parseFloat(product.price as unknown as string),
    categoryName: category[0]?.name ?? "",
    categorySlug: category[0]?.slug ?? "",
  });
});

router.get("/products/:id", async (req, res) => {
  const parseResult = GetProductParams.safeParse({ id: parseInt(req.params.id) });
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [product] = await db
    .select({
      id: productsTable.id,
      name: productsTable.name,
      slug: productsTable.slug,
      description: productsTable.description,
      price: productsTable.price,
      imageUrl: productsTable.imageUrl,
      categoryId: productsTable.categoryId,
      categoryName: categoriesTable.name,
      categorySlug: categoriesTable.slug,
      sustainabilityTags: productsTable.sustainabilityTags,
      certifications: productsTable.certifications,
      featured: productsTable.featured,
      inStock: productsTable.inStock,
      carbonFootprint: productsTable.carbonFootprint,
      origin: productsTable.origin,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(eq(productsTable.id, parseResult.data.id))
    .limit(1);

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({
    ...product,
    price: parseFloat(product.price as unknown as string),
  });
});

export default router;
