import axios from "axios";
import { agtConfig } from "../config/config.js";
import { getBasicAuthHeader } from "../utils/auth.js";

const headers = getBasicAuthHeader(
  agtConfig.username,
  agtConfig.password
);

const api = axios.create({
  baseURL: agtConfig.baseURL,
  headers,
});

export async function listarSeries() {
  const response = await api.get("/listarSeries");
  return response.data;
}

export async function registarFactura(payload) {
  const response = await api.post("/registarFactura", payload);
  return response.data;
}

export async function consultarEstadoFactura(numero) {
  const response = await api.get(`/consultarEstadoFactura/${numero}`);
  return response.data;
}

export async function validarDocumento(payload) {
  const response = await api.post("/validarDocumento", payload);
  return response.data;
}