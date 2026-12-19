import { getProviders, getProviderById } from "./provider.service.js";
import type { Request, Response } from "express";
import {
  providerSearchSchema,
  getProviderbyIdSchema,
} from "./provider.validator.js";

export const getProviderController = async (req: Request, res: Response) => {
  const result = providerSearchSchema.parse({
    subcategorySlug: req.params.subcategorySlug,
    province: req.query.province,
    cities: req.query.cities,
    pricingType: req.query.pricingType,
    maxPrice: req.query.maxPrice,
    taskSize: req.query.taskSize,
  });
  const data = await getProviders(result);
  return res.status(200).json({
    success: true,
    data: data,
  });
};

export const getProviderByIdController = async (
  req: Request,
  res: Response,
) => {
  const result = getProviderbyIdSchema.parse({
    providerId: req.params.providerId,
  });
  const data = await getProviderById(result.providerId);
  return res.status(200).json({
    success: true,
    data,
  });
};
