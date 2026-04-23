import { Router } from "express"
import {
  calculateBMI,
  fetchBMI
} from "../controllers/bmiController.js"

const router = Router()

router.post("/", calculateBMI)
router.get("/", fetchBMI)

export default router