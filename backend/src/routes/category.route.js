import express from "express";

import {
  createCategory,
  getCategory,
} from "../controller/category.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", authMiddleware, createCategory);
router.get("/list", getCategory);

export default router;