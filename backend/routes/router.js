import express from "express"
import { loginController } from "../controllers/authController.js"
import { criarUsuarioController } from "../controllers/authController.js"

const router = express.Router()

router.get("/health", (req, res) => {
    return res.status(200).json("Ok")
})

router.post('/api/login', loginController)
router.post('/api/criarUsuario', criarUsuarioController)

export { router }