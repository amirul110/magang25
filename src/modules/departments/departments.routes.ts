// 1. Import Router dari Express (Solusi Error "Cannot find name Router")
import { Router } from "express";

// 2. Import Middleware Auth (Solusi Error "Cannot find name verifyToken")
import { verifyToken } from "@middleware/jwt.js";

// 3. Import Controller yang sudah dipisah tadi (Solusi Error "Used before declaration")
import {
  fetchDepartmentsFeatureList,
  fetchDepartmentFeatureById,
} from "./departments.controller.js";

const router = Router();

// Pasang Middleware
router.use(verifyToken);

// Pasang Route
// GET / (Akar dari prefix departments_feature)
router.get("/", fetchDepartmentsFeatureList);
router.get("/:id", fetchDepartmentFeatureById);
// Jangan lupa export default
export default router;
