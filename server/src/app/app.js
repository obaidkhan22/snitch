import express from "express";
import userRoutes from "../routes/user.routes.js";
import cookieParser from "cookie-parser";

import productRoutes from "../routes/product.routes.js";
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
export default app;
