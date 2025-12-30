
import express from "express";
import { createMessage, getAllMessages, getSingleMessage, deleteMessage } from "../controllers/contactController.js";

const router = express.Router();

router.post("/", createMessage);
router.get("/", getAllMessages);
router.get("/:id", getSingleMessage);
router.delete("/:id", deleteMessage);

export default router;
