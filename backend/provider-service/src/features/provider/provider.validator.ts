import { z } from "zod";
import { PRICING_TYPES, TASK_SIZES } from "./provider.constant.js";
import mongoose from "mongoose";

export const providerSearchSchema = z
  .object({
    subcategorySlug: z.string().trim().min(1),
    province: z.string().trim().min(1).optional(),
    pricingType: z.enum(PRICING_TYPES).optional(),
    taskSize: z.enum(TASK_SIZES).optional(),
    cities: z
      .union([
        z.string().trim().min(1),
        z.array(z.string().trim().min(1)).min(1),
      ])
      .transform((data) => (Array.isArray(data) ? data : [data]))
      .optional(),
    maxPrice: z
      .string()
      .trim()
      .min(1)
      .transform((data) => Number(data))
      .pipe(z.number().min(0))
      .optional(),
  })
  .refine((data) => (data.cities && !data.province ? false : true), {
    message: "Province must be provided",
    path: ["province"],
  });

export const getProviderbyIdSchema = z.object({
  providerId: z
    .string()
    .trim()
    .refine((id) => mongoose.isObjectIdOrHexString(id), {
      message: "Invalid provider ID",
    }),
});

export type ProviderSearchFilters = z.infer<typeof providerSearchSchema>;
