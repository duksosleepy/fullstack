import { Hono } from "hono";
import { cors } from "hono/cors";
import { prisma } from "@makersaigon/prisma";
import adminUsers from "./routes/admin-users";
import categories from "./routes/categories";
import products from "./routes/products";

const app = new Hono().basePath("/api");

app.use(cors({ origin: "http://localhost:3000" }));

// 既存ルート
app.get("/", async (c) => {
  const categories = await prisma.category.findMany();
  return c.json(categories);
});

const routes = app
  .route("/categories", categories)
  .route("/products", products)
  .route("/admin-users", adminUsers);

export type AppType = typeof routes;

export default {
  port: 3001,
  fetch: app.fetch,
};
