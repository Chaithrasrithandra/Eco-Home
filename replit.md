# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains "Verdant" — a curated sustainable products storefront.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite (Tailwind CSS, Framer Motion, Wouter routing)

## Project: Verdant Sustainable Home

A curated storefront for eco-friendly, sustainably made home products. Brand: Verdant.

### Features
- Home page with hero, featured products, store impact stats, category browse
- Product catalog with category filter and search
- Product detail pages with sustainability certifications, origin, carbon footprint
- Categories browse page
- Admin page for adding products

### Artifacts
- `artifacts/sustainable-home` — React + Vite frontend, preview path: `/`
- `artifacts/api-server` — Express API server, preview path: `/api`

### Database Schema
- `categories` table: id, name, slug, description, image_url, product_count, created_at
- `products` table: id, name, slug, description, price, image_url, category_id, sustainability_tags, certifications, featured, in_stock, carbon_footprint, origin, created_at

### API Endpoints
- `GET /api/products` — list products (filter by category, search, featured)
- `POST /api/products` — create a product
- `GET /api/products/:id` — get product by id
- `GET /api/categories` — list all categories
- `GET /api/collections/featured` — curated featured products
- `GET /api/collections/stats` — store impact stats

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
