const express = require("express")
const router = express.Router()

const validateUser = require ("../middleware/userValidator")
const validarEmail =  require("../middleware/validarEmail")
const {createUser, getUsers, deleteUser, updateUser, sendEmail, getSolicitudes} = require ("../controller/usuarioController")

router.post("/", validateUser, createUser)
router.get("/", getUsers)
router.delete("/:id", deleteUser)
router.put("/:id", updateUser)
router.post("/email", validarEmail,  sendEmail)
router.get("/solicitudes", getSolicitudes)

module.exports = router