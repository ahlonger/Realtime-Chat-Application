import express from "express";
import { authMe, searchUserByUserName, test, uploadAvatar, updateProfile } from "../controllers/userController.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get("/me", authMe);
router.get("/search", searchUserByUserName);
router.get("/test", test);
router.post("/uploadAvatar", upload.single("file"), uploadAvatar);
router.patch("/update", updateProfile);

export default router;