import { Coupon } from "../models/Coupon.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

export const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod, couponCode } = req.body;
  if (!items?.length) {
    return res.status(400).json({ message: "Your cart is empty" });
  }

  const productIds = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds } });

  const normalizedItems = [];

  for (const item of items) {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) {
      return res.status(400).json({ message: "One or more products no longer exist" });
    }
    if (product.inventory < item.quantity) {
      return res
        .status(400)
        .json({ message: `${product.name} is out of stock for the selected quantity` });
    }
    normalizedItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      image: product.image
    });
  }

  const subtotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  let discount = 0;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode, active: true });
    if (coupon && subtotal >= coupon.minOrderValue) {
      discount =
        coupon.type === "percent"
          ? Math.round((subtotal * coupon.value) / 100)
          : coupon.value;
    }
  }

  const total = subtotal + shipping - discount;

  await Promise.all(
    items.map(async (item) => {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { inventory: -item.quantity }
      });
    })
  );

  const order = await Order.create({
    user: req.user?._id,
    items: normalizedItems,
    subtotal,
    shipping,
    discount,
    total,
    couponCode,
    paymentMethod,
    shippingAddress,
    paymentStatus: paymentMethod === "COD" ? "pending" : "paid"
  });

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getAllOrders = async (_req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
};
