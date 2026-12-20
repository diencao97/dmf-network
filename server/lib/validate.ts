import type { RequestHandler } from "express";
import { z } from "zod";

export const validate = (schema: z.ZodTypeAny): RequestHandler => (req, _res, next) => {
  const parsed = schema.parse({ body: req.body, params: req.params, query: req.query }) as { body?: unknown; params?: unknown; query?: unknown };
  req.body = parsed.body ?? req.body;
  // Express 5 exposes req.query through a getter; do not assign to it.
  if (parsed.params) req.params = parsed.params as typeof req.params;
  next();
};
