import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    question: String,
    answer: String
  },
  { _id: false }
);

const reviewSchema = new mongoose.Schema(
  {
    name: String,
    rating: Number,
    comment: String
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    compareAtPrice: Number,
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    category: { type: String, default: "Wellness" },
    badge: String,
    image: String,
    gallery: [String],
    benefits: [String],
    ingredients: [String],
    howToUse: [String],
    faqs: [faqSchema],
    reviews: [reviewSchema],
    inventory: { type: Number, default: 100 },
    featured: { type: Boolean, default: false },
    tags: [String]
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
