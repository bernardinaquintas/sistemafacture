import * as faturacaoService from "../service/service.js";

export async function listarSeries(req, res) {
  try {
    const data = await faturacaoService.listarSeries();
    res.json(data);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
}

export async function registarFactura(req, res) {
  try {
    const data = await faturacaoService.registarFactura(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
}

export async function consultarEstadoFactura(req, res) {
  try {
    const data = await faturacaoService.consultarEstadoFactura(
      req.params.numero
    );
    res.json(data);
  } catch (error) {
    res.status(404).json({ erro: error.message });
  }
}

export async function validarDocumento(req, res) {
  try {
    const data = await faturacaoService.validarDocumento(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
}