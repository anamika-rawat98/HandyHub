import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";

import Category from "../features/category/category.model.js";
import Subcategory from "../features/subcategory/subcategory.model.js";
import Provider from "../features/provider/provider.model.js";

import { categories } from "./data/categories.js";
import { subcategories } from "./data/subcategories.js";
import { providers } from "./data/providers.js";

// Seed Categories
const seedCategories = async () => {
  for (const category of categories) {
    await Category.updateOne(
      { slug: category.slug },
      { $set: category },
      { upsert: true, runValidators: true },
    );
  }

  console.log(`${categories.length} categories seeded successfully!`);
};

// Seed Subcategories
const seedSubcategories = async () => {
  for (const subcategory of subcategories) {
    const { categorySlug, ...subcategoryData } = subcategory;

    const category = await Category.findOne({
      slug: categorySlug,
    });

    if (!category) {
      throw new Error(`Category not found: ${categorySlug}`);
    }

    await Subcategory.updateOne(
      { slug: subcategory.slug },
      {
        $set: {
          ...subcategoryData,
          categoryId: category._id,
        },
      },
      { upsert: true, runValidators: true },
    );
  }

  console.log(`${subcategories.length} subcategories seeded successfully!`);
};

// Seed Providers
const seedProviders = async () => {
  for (const provider of providers) {
    const { services, ...providerData } = provider;

    const resolvedServices = await Promise.all(
      services.map(async (service) => {
        const { subcategorySlug, ...serviceData } = service;

        const subcategory = await Subcategory.findOne({
          slug: subcategorySlug,
        });

        if (!subcategory) {
          throw new Error(`Subcategory not found: ${subcategorySlug}`);
        }

        return {
          ...serviceData,
          subcategoryId: subcategory._id,
        };
      }),
    );

    await Provider.updateOne(
      { email: provider.email },
      {
        $set: {
          ...providerData,
          services: resolvedServices,
        },
      },
      { upsert: true, runValidators: true },
    );
  }

  console.log(`${providers.length} providers seeded successfully!`);
};

// Main seeding function
const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Starting database seeding...");

    await seedCategories();
    await seedSubcategories();
    await seedProviders();

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed.");
  }
};

await seedDatabase();
