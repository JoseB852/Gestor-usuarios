const validarLogin = (req, res, next) =>{
    const {email, password} = req.body

    if(!email || !password) {
        return res.status(400).json({
            success : false,
            message : "No se puedo logear"
        })
    }

    next()

}

module.exports = validarLogin