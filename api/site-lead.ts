// Importações com .js: na Vercel a função roda como ESM no Node, que exige a extensão.
// Rota /api/site-lead na Vercel. A lógica e os testes estão em src/server/siteLeadHandler.ts.
import { handleSiteLead, type LeadRequest, type LeadResponse } from "../src/server/siteLeadHandler.js";

export default function handler(req: LeadRequest, res: LeadResponse) {
  return handleSiteLead(req, res, { env: process.env });
}
