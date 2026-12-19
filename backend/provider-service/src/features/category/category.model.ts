import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    icon: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  });

  //Exporting the interface type of category schema, so do not need to define again for the files needing this.
export type ICategory = mongoose.InferSchemaType<typeof CategorySchema>;
export default mongoose.model('Category', CategorySchema);