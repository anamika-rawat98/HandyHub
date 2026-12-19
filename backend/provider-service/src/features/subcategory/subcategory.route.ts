import {
  getSubcategoriesController,
} from "./subcategory.controller.js";
import { getProviderController } from '../provider/provider.controller.js';
import { Router } from 'express';

const router = Router();

router.get("/", getSubcategoriesController);
router.get("/:subcategorySlug/providers", getProviderController);

export default router;