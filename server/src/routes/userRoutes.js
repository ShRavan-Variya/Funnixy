import express from "express";
import { getUsers, updateWishlist } from "../controllers/userController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, adminOnly, getUsers);
router.post("/wishlist", protect, updateWishlist);

export default router;
