import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { UsersContext } from "../../context/UsersContext";
import "./Users.css";
import { useContext } from "react";

export default function Users() {

  const { profile, deleteUser } = useContext(UsersContext);


  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  const handleDelete = (id) => {
    deleteUser(id)
  }


  return (
    <div className="users-container">

      <h1>Empleados</h1>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Cédula</th>
              <th>Nacimiento</th>
              <th>Ingreso</th>
              <th>Cargo</th>
              <th>Departamento</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {profile?.length > 0 ? (
              profile.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.nombre} {employee.apellido}</td>
                  <td>{employee.telefono}</td>
                  <td>{employee.direccion}</td>
                  <td>{employee.cedula}</td>
                  <td>{formatDate(employee.fecha_nacimiento || employee.fecha_de_nacimiento)}</td>
                  <td>{formatDate(employee.fecha_ingreso || employee.fecha_de_ingreso)}</td>
                  <td>{employee.cargo}</td>
                  <td>{employee.departamento}</td>

                  <td className="actions">
                    <Link to={`/edit-user/${employee.id}`}>
                      <button className="icon-btn edit">
                        <FiEdit />
                      </button>
                    </Link>

                    <button className="icon-btn delete" onClick={() => handleDelete(employee.id)}>
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ textAlign: "center" }}>
                  No hay empleados
                </td>
              </tr>
            )}
          </tbody>

        </table>

      </div>

    </div>
  );
}