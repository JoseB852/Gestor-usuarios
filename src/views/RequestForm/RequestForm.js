import React, { useState, useContext } from "react";
import "./RequestForm.css";
import { UsersContext } from "../../context/UsersContext";

export default function RequestForm() {

  const { user, sendEmail } = useContext(UsersContext);

  const [values, setValues] = useState({
    user_id: user?.id || "",
    solicitud: "",
    mensaje: ""
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(values);

    sendEmail(values)

    setValues({
      user_id: user?.id || "",
      solicitud: "",
      mensaje: ""
    });
    
  };

  return (

    <div className="request-page">

      <form className="container-form" onSubmit={handleSubmit}>

        <div className="form-header">
          <h1>Solicitud</h1>
          <p>Completa el formulario correctamente</p>
        </div>

        <div className="grid">

          <div className="input-group full">
            <label>Tipo de solicitud</label>

            <input
              placeholder="Ej: Vacaciones, permiso, soporte..."
              type="text"
              name="solicitud"
              value={values.solicitud}
              onChange={handleChange}
            />
          </div>

          <div className="input-group full">
            <label>Mensaje</label>

            <textarea
              rows="6"
              name="mensaje"
              placeholder="Escribe tu solicitud..."
              value={values.mensaje}
              onChange={handleChange}
            />
          </div>

        </div>

        <button type="submit" className="btn-submit">
          Enviar
        </button>

      </form>

    </div>
  );
}