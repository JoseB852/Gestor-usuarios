const validateUser = (req, res, next) => {
    const {
      email,
      password,
      rol,
      nombre,
      apellido
    } = req.body;
  

    if (!email || !password || !rol || !nombre || !apellido) {
      return res.status(400).json({
        success: false,
        message: "Faltan campos obligatorios"
      });
    }
  

    const validRoles = ["admin", "employee"];
    if (!validRoles.includes(rol)) {
      return res.status(400).json({
        success: false,
        message: "Rol inválido"
      });
    }
  

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "La contraseña debe tener al menos 6 caracteres"
      });
    }
  
    next(); 
  };
  
  module.exports = validateUser;