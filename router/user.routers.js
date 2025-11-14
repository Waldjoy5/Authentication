import express from "express"
import { registerUser } from "../controller/User.controler.js"

const router = express.Router()

// router.get("/register",registerUser);

router.post("/register",registerUser);


export default router;