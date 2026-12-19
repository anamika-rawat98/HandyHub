export type Subcategory = {
  _id: string;
  name: string;
  slug: string;
  description: string | null;
  categoryId: string;
};

export type GetSubcategoriesVariables = {
  slug: string;
};

export type GetSubcategoryData = {
  subcategoriesByCategory: Subcategory[];
};
