import request from "supertest";
import app from "../src/app.js";

describe("API Faturação Eletrónica - AGT", () => {

  it("Deve listar séries", async () => {
    const res = await request(app).get("/api/faturacao/series");

    expect(res.statusCode).toBe(200);
    expect(res.body).toBeDefined();
  });

  it("Deve validar documento", async () => {
    const payload = {
      numeroFactura: "FT-TEST-001",
      dataEmissao: "2025-12-22T12:00:00Z",
    };

    const res = await request(app)
      .post("/api/faturacao/validar")
      .send(payload);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("valido");
  });

  it("Deve consultar estado da factura", async () => {
    const res = await request(app)
      .get("/api/faturacao/facturas/FT-TEST-001/estado");

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("estado");
  });

});
