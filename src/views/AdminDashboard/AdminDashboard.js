import React, { useContext, useMemo } from "react";
import { Navigate } from "react-router-dom";
import "./AdminDashboard.css";
import { UsersContext } from "../../context/UsersContext";

export default function AdminDashboard() {

  const { profile, user, email } = useContext(UsersContext);

  // ✅ useMemo SIEMPRE arriba
  const stats = useMemo(() => {

    const total = profile?.length || 0;

    const admins =
      profile?.filter(
        (u) => u.rol?.toLowerCase() === "admin"
      ).length || 0;

    const employees =
      profile?.filter(
        (u) => u.rol?.toLowerCase() === "employee"
      ).length || 0;

    // 🔥 SOLICITUDES
    const totalRequests = email?.length || 0;

    const pendingRequests =
      email?.filter(
        (r) => r.estado === "pendiente"
      ).length || 0;

    const approvedRequests =
      email?.filter(
        (r) => r.estado === "aprobada"
      ).length || 0;

    const rejectedRequests =
      email?.filter(
        (r) => r.estado === "rechazada"
      ).length || 0;

    // 🏢 DEPARTAMENTOS
    const byDept =
      profile?.reduce((acc, currentUser) => {

        const dep =
          currentUser.departamento ||
          "Sin departamento";

        acc[dep] = (acc[dep] || 0) + 1;

        return acc;

      }, {}) || {};

    // 👥 ÚLTIMOS USUARIOS
    const latest =
      profile
        ?.slice()
        ?.sort((a, b) => b.id - a.id)
        ?.slice(0, 5) || [];

    // 📩 ÚLTIMAS SOLICITUDES
    const latestRequests =
      email
        ?.slice()
        ?.sort((a, b) => b.id - a.id)
        ?.slice(0, 5) || [];

    return {
      total,
      admins,
      employees,
      byDept,
      latest,

      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      latestRequests
    };

  }, [profile, email]);

  const formatDate = (date) => {

    if (!date) return "—";

    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  // ✅ DESPUÉS de hooks
  if (!user) {
    return (
      <div className="admin-container">
        <h1>Cargando...</h1>
      </div>
    );
  }

  // 🔒 proteger dashboard
  if (user?.rol !== "admin") {
    return <Navigate to="/employee" />;
  }

  return (
    <div className="admin-container">

      <h1 className="title">
        Dashboard Administrador
      </h1>

      {/* 🔥 KPI */}
      <div className="grid-cards">

        <div className="card">
          <h2>{stats.total}</h2>
          <p>Total Usuarios</p>
        </div>

        <div className="card">
          <h2>{stats.admins}</h2>
          <p>Administradores</p>
        </div>

        <div className="card">
          <h2>{stats.employees}</h2>
          <p>Empleados</p>
        </div>

        <div className="card">
          <h2>{stats.totalRequests}</h2>
          <p>Solicitudes</p>
        </div>

      </div>

      {/* 📨 SOLICITUDES */}
      <div className="section">

        <h2>Estado de solicitudes</h2>

        <div className="grid-cards">

          <div className="card pending">
            <h2>{stats.pendingRequests}</h2>
            <p>Pendientes</p>
          </div>

          <div className="card approved">
            <h2>{stats.approvedRequests}</h2>
            <p>Aprobadas</p>
          </div>

          <div className="card rejected">
            <h2>{stats.rejectedRequests}</h2>
            <p>Rechazadas</p>
          </div>

        </div>

      </div>

      {/* 🏢 DEPARTAMENTOS */}
      <div className="section">

        <h2>Departamentos</h2>

        <div className="dept-grid">

          {Object.entries(stats.byDept).map(([dep, count]) => (

            <div
              key={dep}
              className="dept-card"
            >
              <span>{dep}</span>
              <strong>{count}</strong>
            </div>

          ))}

        </div>

      </div>

      {/* 👥 ÚLTIMOS */}
      <div className="section">

        <h2>Últimos usuarios</h2>

        <div className="list">

          {stats.latest?.map((u) => (

            <div
              key={u.id}
              className="list-item"
            >

              <div>
                <strong>
                  {u.nombre || "Sin nombre"}{" "}
                  {u.apellido || ""}
                </strong>

                <p>
                  {u.departamento ||
                    "Sin departamento"}
                </p>
              </div>

              <div className="right">

                <span
                  className={`role ${u.rol?.toLowerCase()}`}
                >
                  {u.rol}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* 📩 ÚLTIMAS SOLICITUDES */}
      <div className="section">

        <h2>Últimas solicitudes</h2>

        <div className="list">

          {stats.latestRequests?.map((r) => (

            <div
              key={r.id}
              className="list-item"
            >

              <div>
                <strong>
                  {r.nombre} {r.apellido}
                </strong>

                <p>{r.solicitud}</p>
              </div>

              <div className="right">

                <span
                  className={`role ${r.estado}`}
                >
                  {r.estado}
                </span>

                <small>
                  {formatDate(r.created_at)}
                </small>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}