import { Router } from 'express';
import {
  getCategoriesController,
} from './category.controller.js';
import { getSubCategoryByCategoryController } from '../subcategory/subcategory.controller.js';

const router = Router();

//This is our index route so having / only as path.
router.get("/", getCategoriesController);
router.get("/:slug/subcategories", getSubCategoryByCategoryController);

export default router;