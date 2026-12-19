import Provider from "./provider.model.js";
import Subcategory from "../subcategory/subcategory.model.js";
import type { IProvider } from "./provider.model.js";
import { AppError } from "../../utils/appError.js";
import type { ProviderSearchFilters } from "./provider.validator.js";

//Used to handle types of query operators such as $gte $or
import type { ObjectId, QueryFilter } from "mongoose";

export const getProviders = async (searchFilters: ProviderSearchFilters) => {
  const subcategory = await Subcategory.findOne(
    {
      isActive: true,
      slug: searchFilters.subcategorySlug,
    },
    { _id: 1 },
  ).lean();
  if (!subcategory) {
    throw new AppError("SubCategory does not exists", 404);
  }
  const providerFilters: QueryFilter<IProvider> = {};
  if (searchFilters.province) {
    providerFilters.province = searchFilters.province;
  }
  if (searchFilters.cities?.length) {
    providerFilters.$or = [
      { city: { $in: searchFilters.cities } },
      { serviceAreas: { $in: searchFilters.cities } },
    ];
  }
  const serviceFilters: QueryFilter<IProvider["services"][number]> = {};
  serviceFilters.subcategoryId = subcategory._id;
  if (searchFilters.pricingType) {
    serviceFilters.pricingType = searchFilters.pricingType;
  }
  if (searchFilters.maxPrice !== undefined) {
    serviceFilters.price = { $lte: searchFilters.maxPrice };
  }
  if (searchFilters.taskSize) {
    serviceFilters.supportedTaskSizes = searchFilters.taskSize;
  }
  return await Provider.find(
    {
      ...providerFilters,
      services: {
        $elemMatch: serviceFilters,
      },
    },
    {
      name: 1,
      description: 1,
      profileImage: 1,
      email: 1,
      phone: 1,
      city: 1,
      province: 1,
      serviceAreas: 1,
      services: {
        $elemMatch: serviceFilters,
      },
      _id: 1,
    },
  )
    .sort({ name: 1 })
    .lean();
};

export const getProviderById = async (providerId: string) => {
  const provider = await Provider.findById(providerId, {
    name: 1,
    description: 1,
    profileImage: 1,
    email: 1,
    phone: 1,
    city: 1,
    province: 1,
    serviceAreas: 1,
    services: 1,
    _id: 1,
  }).lean();
  if (!provider) throw new AppError("Provider does not exists", 404);
  return provider;
};
