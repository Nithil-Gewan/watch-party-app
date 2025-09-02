import express from "express";
import multer from "multer";
import auth from "../middleware/authMiddleware.js";
import { createParty, joinParty, streamVideo } from "../controllers/partyController.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/create", auth, upload.single("video"), createParty);
router.get("/join/:token", auth, joinParty);
router.get("/stream/:filename", streamVideo);

export default router;
