import { Router } from "express";
import { db, productsTable, categoriesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/collections/featured", async (_req, res) => {
  const products = await db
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
    .where(eq(productsTable.featured, true))
    .limit(8);

  res.json({
    title: "Curated for You",
    description:
      "Our editors hand-pick each product for its exceptional sustainability credentials and beautiful craftsmanship.",
    products: products.map((p) => ({
      ...p,
      price: parseFloat(p.price as unknown as string),
    })),
  });
});

router.get("/collections/stats", async (_req, res) => {
  const [productCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productsTable);

  const [categoryCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(categoriesTable);

  res.json({
    totalProducts: Number(productCount.count),
    totalCategories: Number(categoryCount.count),
    co2SavedKg: 1248,
    plasticFreePct: 94,
    certifiedOrganicPct: 67,
    countriesRepresented: 28,
  });
});

export default router;
