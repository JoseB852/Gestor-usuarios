import React, { useContext } from "react";
import { UsersContext } from "../../context/UsersContext";
import "./EmployeePortal.css";

export default function EmployeePortal() {

  const { user, profile } = useContext(UsersContext);

  // Buscar información del empleado actual
  const employee = profile?.find(
    (emp) => emp.id === user?.id
  );

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (!user || !profile || !employee) {
    return (
      <div className="employee-container">
        <h1>No se encontró información del usuario</h1>
      </div>
    );
  }

  return (
    <div className="employee-container">

      <div className="employee-card">

        <div className="employee-header">
          <h1>Mi Perfil</h1>
          <p>Información personal del empleado</p>
        </div>

        <div className="employee-grid">

          <div className="info-box">
            <span>Nombre</span>
            <h3>{employee.nombre} {employee.apellido}</h3>
          </div>

          <div className="info-box">
            <span>Teléfono</span>
            <h3>{employee.telefono}</h3>
          </div>

          <div className="info-box">
            <span>Dirección</span>
            <h3>{employee.direccion}</h3>
          </div>

          <div className="info-box">
            <span>Cédula</span>
            <h3>{employee.cedula}</h3>
          </div>

          <div className="info-box">
            <span>Fecha Nacimiento</span>
            <h3>
              {formatDate(
                employee.fecha_nacimiento ||
                employee.fecha_de_nacimiento
              )}
            </h3>
          </div>

          <div className="info-box">
            <span>Fecha Ingreso</span>
            <h3>
              {formatDate(
                employee.fecha_ingreso ||
                employee.fecha_de_ingreso
              )}
            </h3>
          </div>

          <div className="info-box">
            <span>Cargo</span>
            <h3>{employee.cargo}</h3>
          </div>

          <div className="info-box">
            <span>Departamento</span>
            <h3>{employee.departamento}</h3>
          </div>

        </div>

      </div>

    </div>
  );
}