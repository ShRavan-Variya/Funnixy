import { Product } from "../models/Product.js";

export const getProducts = async (req, res) => {
  const { sort = "featured", q = "" } = req.query;
  const query = q ? { name: { $regex: q, $options: "i" } } : {};
  const sortMap = {
    featured: { featured: -1, createdAt: -1 },
    priceAsc: { price: 1 },
    priceDesc: { price: -1 },
    rating: { rating: -1 }
  };

  const products = await Product.find(query).sort(sortMap[sort] || sortMap.featured);
  res.json(products);
};

export const getProductBySlug = async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};
