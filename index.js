import express from "express";
import dotenv from "dotenv";
import productRoutes from "./router/productRouter.js";
import authRouter from "./router/authRouter.js";
import db from "./models/index.js";
import errorHandler from "./middlewares/errorHandler.js";
import swaggerUi from "swagger-ui-express"
import swaggerSpec from "./config/swagger.js";

dotenv.config();

const app = express();

app.use(express.json());

//Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/* DATABASE CONNECTION */
(async () => {
  try {
    console.log("Connecting to database...");
    await db.sequelize.authenticate();
    await db.sequelize.sync();
    console.log("Database connected & synced");
  } catch (error) {
    console.error("Database error:", error);
    process.exit(1); // stop server if DB fails
  }
})();

/* ROUTES */
app.use("/products", productRoutes);
app.use("/auth", authRouter);

app.use(errorHandler);

/* SERVER */
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
