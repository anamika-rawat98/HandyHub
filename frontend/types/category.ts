export type Category = {
  _id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
};

export type GetCategoryData = {
  categories: Category[];
};
