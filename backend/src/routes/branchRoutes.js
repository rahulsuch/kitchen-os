import express from "express";
import {
  getBranches,
  createBranch,
  updateBranch,
  deleteBranch,
} from "../../controllers/branchController.js";
import { protect } from "../../middleware/authMiddleware.js";

const router = express.Router();

// All branch routes are protected
router.get("/", protect, getBranches);
router.post("/", protect, createBranch);
router.put("/:id", protect, updateBranch);
router.delete("/:id", protect, deleteBranch);

export default router;
