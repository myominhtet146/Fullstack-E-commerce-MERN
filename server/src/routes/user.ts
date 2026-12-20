import { Router } from "express";
import { getUserInfo, loginUser, registerUser, resetPassword, sendForgotPasswordEmail, updateEmail, updateName, updatePassword, uploadAvator, userLogout } from "../controllers/user.js";
import { protect } from "../middlewares/authMiddleware.js";
import { loginValidator, passwordChangeValidator, passwordResetValidator, registerValidator, updateEmailValidator, updateNameValidator, updatePasswordValidator, uploadImageValidator } from "../validators/user.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const router = Router();

router.post("/register", registerValidator, validateRequest , registerUser);
router.post("/login", loginValidator, validateRequest, loginUser);
router.delete("/logout", userLogout);
router.post("/upload", uploadImageValidator, validateRequest, protect, uploadAvator);
router.get("/me", protect, getUserInfo);
router.post("/update-email", updateEmailValidator, validateRequest, protect, updateEmail);
router.post("/update-name", updateNameValidator, validateRequest, protect, updateName);
router.post("/update-password", updatePasswordValidator, validateRequest, protect, updatePassword);
router.post("/forgot-password",passwordResetValidator, validateRequest, sendForgotPasswordEmail);
router.post("/reset-password/:token", passwordChangeValidator, validateRequest, resetPassword)

export default router