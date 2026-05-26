const express =  require("express")
const router = express.Router();


const {createUser, login} = require("../controller/authController")
const validarLogin = require("../middleware/validarLogin")

router.post("/register", createUser)
router.post("/login", validarLogin, login)

module.exports = router