import express from "express";
import faturacaoRoutes from "./routes/routes.js";

const app = express();

app.use(express.json());

app.use("/api/faturacao", faturacaoRoutes);

export default app;
