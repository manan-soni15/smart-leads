import express from "express";
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} from "../controllers/leadController";

import { protect } from "../middleware/authMiddleware";
import { authorizeRoles } from "../middleware/roleMiddleware";

const router = express.Router();

router.get("/", protect, getLeads);
router.get("/:id", protect, getLeadById);

router.post(
  "/",
  protect,
  authorizeRoles("Admin"),
  createLead
);

router.put(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  updateLead
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("Admin"),
  deleteLead
);

export default router;