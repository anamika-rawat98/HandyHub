import express from "express";
import categoryRouter from "./features/category/category.route.js";
import subcategoryRouter from "./features/subcategory/subcategory.route.js";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "node:fs";
import { errorHandler } from "./middleware/error.middleware.js";
import providerRoute from "./features/provider/provider.route.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    service: "provider",
    status: "healthy",
  });
});

//Registered Category Router
app.use("/api/categories", categoryRouter);

app.use("/api/subcategories", subcategoryRouter);

app.use("/api/provider", providerRoute);

//Converting swagger json output into js object
const swaggerDocument = JSON.parse(
  readFileSync("./src/config/swagger-output.json", "utf-8"),
);

//Registering Swagger middleware
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(errorHandler);

export default app;
