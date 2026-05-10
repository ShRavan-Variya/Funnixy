import { Coupon } from "../models/Coupon.js";

export const validateCoupon = async (req, res) => {
  const { code, subtotal } = req.body;
  const coupon = await Coupon.findOne({ code, active: true });

  if (!coupon || subtotal < coupon.minOrderValue) {
    return res.status(400).json({ valid: false, message: "Coupon is not applicable" });
  }

  const discount =
    coupon.type === "percent" ? Math.round((subtotal * coupon.value) / 100) : coupon.value;

  res.json({
    valid: true,
    discount,
    code: coupon.code
  });
};
