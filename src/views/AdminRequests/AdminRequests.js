import React, { useContext } from "react";
import { UsersContext } from "../../context/UsersContext";
import "./AdminRequests.css";

export default function AdminRequests() {

  const { email } = useContext(UsersContext);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  return (
    <div className="requests-page">

      <div className="requests-container">

        <div className="requests-header">
          <h1>Solicitudes</h1>
          <p>Listado de solicitudes enviadas por empleados</p>
        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Usuario</th>
                <th>Solicitud</th>
                <th>Mensaje</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>

            <tbody>

              {email?.length > 0 ? (
                email.map((item) => (
                  <tr key={item.id}>

                    <td> {item.nombre} {item.apellido}</td>

                    <td>{item.solicitud}</td>

                    <td className="mensaje">
                      {item.mensaje}
                    </td>

                    <td>
                      <span className={`estado ${item.estado}`}>
                        {item.estado}
                      </span>
                    </td>

                    <td>{formatDate(item.created_at)}</td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    style={{ textAlign: "center" }}
                  >
                    No hay solicitudes
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}