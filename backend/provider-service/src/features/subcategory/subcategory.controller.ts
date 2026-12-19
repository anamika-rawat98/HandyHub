import type { Request, Response } from "express";
import {
  getSubcategories,
  getSubCategoryByCategory,
} from "./subcategory.service.js";
import { AppError } from "../../utils/appError.js";

export const getSubcategoriesController = async (
  req: Request,
  res: Response,
) => {
  const data = await getSubcategories();
  return res.status(200).json({
    success: true,
    data: data,
  });
};

export const getSubCategoryByCategoryController = async (
  req: Request,
  res: Response,
) => {
  const { slug } = req.params;
  if (typeof slug !== "string") {
    throw new AppError("Invalid category slug", 400);
  }
  const data = await getSubCategoryByCategory(slug);
  return res.status(200).json({
    success: true,
    data: data,
  });
};
