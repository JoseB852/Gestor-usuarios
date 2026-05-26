const db = require("../config/db")
const bcrypt = require("bcrypt");


const createUser = async (req, res, next) => {
    try {

        const { email, password } = req.body
        const password_hash = await bcrypt.hash(password, 10);
        const rol = "employed"
        const query = "INSERT INTO users (email, password_hash, rol) VALUES(?,?,?)"
        const [result] = await db.query(query, [email, password_hash, rol])

        res.json({
            success: true,
            data: {
                id: result.insertId,
                email,
                rol
            }
        })

    } catch (error) {
        next(error)
    }
}

const login = async (req, res, next) => {

    try {

        const { email, password } = req.body

        const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Credenciales Invalidas"
            });
        }

        const user = rows[0];

        const match = await bcrypt.compare(
            password,
            user.password_hash
        );

        if(!match){
            return res.status(401).json({
                success: false,
                message : "Credenciales Invalidas"
            })
        }

        res.json({
            success : true,
            user : {
                id : user.id,
                email : user.email,
                rol : user.rol
            }
        })


    } catch (error) {
        next(error)
    }

}

module.exports = {
    createUser,
    login
}