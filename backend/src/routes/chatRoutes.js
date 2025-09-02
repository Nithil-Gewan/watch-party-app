import express from "express";
import auth from "../middleware/authMiddleware.js";
import { getChats, addChat } from "../controllers/chatController.js";

const router = express.Router();

router.get("/:partyId", auth, getChats);
router.post("/:partyId", auth, addChat);

export default router;
