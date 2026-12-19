import mongoose from "mongoose";
import { PRICING_TYPES, TASK_SIZES } from "./provider.constant.js";

const ProviderServiceSchema = new mongoose.Schema(
  {
    subcategoryId: {
      type: mongoose.Schema.ObjectId,
      ref: "Subcategory",
      required: true,
    },
    specializations: {
      type: [String],
      default: [],
    },
    pricingType: {
      type: String,
      enum: PRICING_TYPES,
      required: true,
    },
    price: {
      type: Number,
      min: 0,
      required: true,
    },
    supportedTaskSizes: {
      type: [String],
      enum: TASK_SIZES,
    },
  },
  {
    _id: false,
  },
);

const ProviderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    profileImage: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    province: {
      type: String,
      required: true,
      trim: true,
    },
    serviceAreas: {
      type: [String],
      default: [],
    },
    services: {
      type: [ProviderServiceSchema],
      required: true,
      validate: {
        validator: (services: unknown[]) => services.length > 0,
        message: "At least one service is required",
      },
    },
    embedding: {
      type: [Number],
      default: undefined,
    },
  },
  {
    timestamps: true,
  },
);

export type IProvider = mongoose.InferSchemaType<typeof ProviderSchema>;
export default mongoose.model("Provider", ProviderSchema);
