import express from "express"
import cotegoryControllers from "../controllers/cotegories.js"
import middlewarw from "../middlewares/validations.js"
import router from "../controllers/cotegories.js"  

const router = express.Router()


router

.get("/api/v1/catigories/all",categoryController.getAllCategoriy)
.post("/api/v1/catigories",categoryController.createCategory)

export default router