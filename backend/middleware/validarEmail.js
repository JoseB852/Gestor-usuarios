const validarEmail = (req, res, next) =>{

    const {user_id, solicitud, mensaje} = req.body

    if(!user_id || !solicitud || !mensaje){
        return res.status(400).json({
            error : "Debes completar todo los campos"
        })
    }
    next()

}

module.exports = validarEmail