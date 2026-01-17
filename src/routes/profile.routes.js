import express from "express";
import {
  getProfile,
  getProjectsBySkill,
  searchProfile
} from "../controllers/profile.controller.js";

const router = express.Router();

router.get("/profile", getProfile);
router.get("/projects", getProjectsBySkill);
router.get("/search", searchProfile);

export default router;
