import Subcategory from "./subcategory.model.js";
import Category from "../category/category.model.js";
import { AppError } from "../../utils/appError.js";

export const getSubcategories = async () => {
  return await Subcategory.find(
    {
      isActive: true,
    },
    {
      _id: 1,
      slug: 1,
      name: 1,
      description: 1,
      categoryId: 1,
    },
  )
    .sort({ name: 1 })
    .lean();
};

export const getSubCategoryByCategory = async (slug: string) => {
  const category = await Category.findOne(
    {
      slug: slug,
      isActive: true,
    },
    { _id: 1 },
  ).lean();
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  return await Subcategory.find(
    {
      categoryId: category._id,
      isActive: true,
    },
    {
      _id: 1,
      slug: 1,
      name: 1,
      description: 1,
      categoryId: 1,
    },
  )
    .sort({ name: 1 })
    .lean();
};
