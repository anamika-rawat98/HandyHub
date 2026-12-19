import { getProviderByIdController } from "./provider.controller.js";
import { Router } from "express";

const route = Router();

route.get("/:providerId", getProviderByIdController);

export default route;
