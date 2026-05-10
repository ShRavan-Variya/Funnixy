import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { connectDb } from "../config/db.js";
import { Coupon } from "../models/Coupon.js";
import { Product } from "../models/Product.js";
import { User } from "../models/User.js";
import { products } from "./products.js";

dotenv.config();

await connectDb();

await Product.deleteMany();
await Coupon.deleteMany();
await User.deleteMany();

await Product.insertMany(products);
await Coupon.insertMany([
  { code: "WELCOME10", type: "percent", value: 10, minOrderValue: 999 },
  { code: "DETOX150", type: "flat", value: 150, minOrderValue: 1499 }
]);

await User.create({
  name: "Admin",
  email: "admin@funnixy.com",
  password: await bcrypt.hash("Admin@123", 10),
  role: "admin"
});

console.log("Seed completed");
process.exit(0);
