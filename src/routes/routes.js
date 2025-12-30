import { Router } from "express";
import {
  listarSeries,
  registarFactura,
  consultarEstadoFactura,
  validarDocumento,
} from "../controllers/controller.js";

const router = Router();

router.get("/series", listarSeries);
router.post("/facturas", registarFactura);
router.get("/facturas/:numero/estado", consultarEstadoFactura);
router.post("/validar", validarDocumento);

export default router;