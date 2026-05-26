import React, { useContext, useState, useEffect } from "react";
import "./UserForm.css";
import { UsersContext } from "../../context/UsersContext";
import { useNavigate, useParams } from "react-router-dom";

export default function UserForm() {

  const { createUser, getUsers, updateUser, profile } = useContext(UsersContext);
  const { id } = useParams()
  const Navigate = useNavigate()

  const [values, setValues] = useState({
    email: "",
    password: "",
    rol: "employee",
    nombre: "",
    apellido: "",
    telefono: "",
    direccion: "",
    cedula: "",
    fecha_de_nacimiento: "",
    fecha_de_ingreso: "",
    cargo: "",
    departamento: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();



    try {

      if (id) {

        await updateUser(values, id);
      } else {
        await createUser(values);
      }

      await getUsers();

      setValues({
        email: "",
        password: "",
        rol: "employee",
        nombre: "",
        apellido: "",
        telefono: "",
        direccion: "",
        cedula: "",
        fecha_de_nacimiento: "",
        fecha_de_ingreso: "",
        cargo: "",
        departamento: ""
      });

    } catch (error) {
      console.log("Error creando usuario:", error);
    }

    Navigate("/users")
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {

    if (id && profile) {

      const userToEdit = profile.find(
        (u) => u.id === Number(id)
      );

      if (userToEdit) {

        setValues({
          email: userToEdit.email || "",
          password: "",
          rol: userToEdit.rol || "employee",
          nombre: userToEdit.nombre || "",
          apellido: userToEdit.apellido || "",
          telefono: userToEdit.telefono || "",
          direccion: userToEdit.direccion || "",
          cedula: userToEdit.cedula || "",
          fecha_de_nacimiento:
            userToEdit.fecha_nacimiento?.split("T")[0] || "",

          fecha_de_ingreso:
            userToEdit.fecha_ingreso?.split("T")[0] || "",

          cargo: userToEdit.cargo || "",
          departamento: userToEdit.departamento || ""
        });

      }
    }

  }, [id, profile]);

  return (
    <form className="user-form" onSubmit={handleSubmit}>

      <div className="grid">

        {!id && (
          <>
            <input
              placeholder="Email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
            />

            <input
              placeholder="Contraseña"
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
            />

            <select
              name="rol"
              value={values.rol}
              onChange={handleChange}
            >
              <option value="employee">Empleado</option>
              <option value="admin">Admin</option>
            </select>
          </>
        )}
        <input
          placeholder="Nombre"
          name="nombre"
          value={values.nombre}
          onChange={handleChange}
        />

        <input
          placeholder="Apellido"
          name="apellido"
          value={values.apellido}
          onChange={handleChange}
        />

        <input
          placeholder="Teléfono"
          name="telefono"
          value={values.telefono}
          onChange={handleChange}
        />

        <input
          placeholder="Dirección"
          name="direccion"
          value={values.direccion}
          onChange={handleChange}
        />

        <input
          placeholder="Cédula"
          name="cedula"
          value={values.cedula}
          onChange={handleChange}
        />

        <input
          type="date"
          name="fecha_de_nacimiento"
          value={values.fecha_de_nacimiento}
          onChange={handleChange}
        />

        <input
          type="date"
          name="fecha_de_ingreso"
          value={values.fecha_de_ingreso}
          onChange={handleChange}
        />

        <input
          placeholder="Cargo"
          name="cargo"
          value={values.cargo}
          onChange={handleChange}
        />

        <input
          placeholder="Departamento"
          name="departamento"
          value={values.departamento}
          onChange={handleChange}
        />

      </div>

      <button type="submit" className="btn-submit">
        {id ? "Actualizar Usuario" : "Guardar"}
      </button>

    </form>
  );
}