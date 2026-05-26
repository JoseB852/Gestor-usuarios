require("dotenv").config()
const express = require("express")
const cors = require("cors")

const authRoutes = require("./routes/auth")
const usuariosRoutes = require("./routes/userRoutes")
const manejadorErrores = require("./middleware/manejadorErrores")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/auth", authRoutes)
app.use("/usuarios", usuariosRoutes)
app.use(manejadorErrores)


const PORT = process.env.PORT || 3000
app.listen(PORT, () =>{
    console.log(`Servidor corriendo en puerto ${PORT}`)
})