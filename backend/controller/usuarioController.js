const transporter = require("../config/mailer")
const db = require("../config/db");
const bcrypt = require("bcrypt");

const createUser = async (req, res, next) => {
  try {

    const { email, password, rol, nombre, apellido, telefono, direccion, cedula, fecha_de_nacimiento, fecha_de_ingreso, cargo, departamento } = req.body;

    // HASH PASSWORD
    const password_hash = await bcrypt.hash(password, 10);

    // INSERT USER
    const [userResult] = await db.query(
      "INSERT INTO users (email, password_hash, rol) VALUES (?, ?, ?)",
      [email, password_hash, rol]
    );

    const userId = userResult.insertId;

    // INSERT PROFILE
    const [profileResult] = await db.query(
      `INSERT INTO employee_profiles 
      (
        user_id,
        nombre,
        apellido,
        telefono,
        direccion,
        cedula,
        fecha_nacimiento,
        fecha_ingreso,
        cargo,
        departamento
      ) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        nombre,
        apellido,
        telefono,
        direccion,
        cedula,
        fecha_de_nacimiento,
        fecha_de_ingreso,
        cargo,
        departamento
      ]
    );

    res.status(201).json({
      success: true,
      message: "Usuario creado correctamente",
      userId,
      profileId: profileResult.insertId
    });

  } catch (error) {

    // EMAIL REPETIDO
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        success: false,
        message: "El correo ya está registrado"
      });
    }

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error interno del servidor"
    });
  }
};
const getUsers = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        users.id,
        users.email,
        users.rol,
        employee_profiles.nombre,
        employee_profiles.apellido,
        employee_profiles.telefono,
        employee_profiles.direccion,
        employee_profiles.cedula,
        employee_profiles.fecha_nacimiento,
        employee_profiles.fecha_ingreso,
        employee_profiles.cargo,
        employee_profiles.departamento
      FROM users
      LEFT JOIN employee_profiles
      ON users.id = employee_profiles.user_id
    `);

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID inválido"
      });
    }

    // 1. eliminar perfil
    await db.query(
      "DELETE FROM employee_profiles WHERE user_id = ?",
      [id]
    );

    // 2. eliminar usuario
    const [result] = await db.query(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    res.json({
      success: true,
      message: "Usuario eliminado correctamente"
    });

  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {

    const id = Number(req.params.id)
    if (isNaN(id)) {
      return res.status(400).json({
        message: "Id inavlido"
      })
    }

    const { nombre, apellido, telefono, direccion, fecha_de_nacimiento, fecha_de_ingreso, cargo, departamento } = req.body
    const query = "UPDATE employee_profiles SET nombre = ?, apellido = ?, telefono = ?, direccion = ?, fecha_nacimiento = ?, fecha_ingreso = ?, cargo = ?, departamento = ? WHERE user_id = ?"
    const [result] = await db.query(query, [nombre, apellido, telefono, direccion, fecha_de_nacimiento, fecha_de_ingreso, cargo, departamento, id])

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Usuario no econtrado'
      })
    }

    res.json({
      success: true,
      message: "Usuario actualizado correctamente"
    });

  } catch (error) {
    next(error)
  }
}

const sendEmail = async (req, res, next) => {
  try {

    const { user_id, solicitud, mensaje } = req.body;

    await db.query(
      `
      INSERT INTO requests
      (
        user_id,
        solicitud,
        mensaje
      )
      VALUES (?, ?, ?)
      `,
      [user_id, solicitud, mensaje]
    );

    // 🔥 ENVIAR CORREO
    const mailOptions = {
      from: "jbetancourts976@gmail.com",
      to: "jbetancourts976@gmail.com",
      subject: solicitud,
      text: `
      Usuario ID: ${user_id}
      Solicitud: ${solicitud}
      Mensaje: ${mensaje}
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: "Correo enviado correctamente"
    });

  } catch (error) {
    next(error);
  }
};

const getSolicitudes = async (req, res, next) => {

  try {

    const [rows] = await db.query(`SELECT requests.id, requests.solicitud, requests.mensaje, requests.estado, requests.created_at, users.email, employee_profiles.nombre, employee_profiles.apellido FROM requests
      JOIN users ON requests.user_id = users.id JOIN employee_profiles ON employee_profiles.user_id = users.id ORDER BY requests.created_at DESC`);

    res.json({
      success: true,
      data: rows
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getUsers,
  deleteUser,
  updateUser,
  sendEmail,
  getSolicitudes

};