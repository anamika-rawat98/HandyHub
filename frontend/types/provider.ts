export type PricingType = "hourly" | "fixed" | "per_visit";

export type TaskSize = "small" | "medium" | "large";

export type ProviderService = {
  subcategoryId: string;
  specializations: string[];
  pricingType: PricingType;
  price: number;
  supportedTaskSizes: TaskSize[] | null;
};

export type ProviderSearchFilters = {
  subcategorySlug: string;
  province?: string | null;
  cities?: string[] | null;
  pricingType?: PricingType | null;
  maxPrice?: number | null;
  taskSize?: TaskSize | null;
};

export type Provider = {
  _id: string;
  name: string;
  description: string;
  profileImage: string | null;
  email: string;
  phone: string;
  city: string;
  province: string;
  serviceAreas: string[];
  services: ProviderService[];
};

export type GetProvidersData = {
  providers: Provider[];
};

export type GetProvidersVariables = {
  filters: ProviderSearchFilters;
};

export type GetProviderVariable = {
  providerId: string;
};
