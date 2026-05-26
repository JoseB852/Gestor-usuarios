import React, { useState, useContext } from "react";
import {FaBars,FaUsers,FaUserPlus,FaChartLine,FaHome,FaSignOutAlt,FaFileAlt} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { UsersContext } from "../../context/UsersContext";
import "./Sidebar.css";

export default function Sidebar() {

  const [open, setOpen] = useState(true);
  const { user, logout } = useContext(UsersContext);
  const navigate = useNavigate();
  if (!user) {
    return (
      <div style={{ color: "white", padding: 20 }}>
        Cargando...
      </div>
    );
  }

  const handleLogout = () => {

    logout();

    setTimeout(() => {
      navigate("/");
    }, 0);
  };

  return (
    <>
      {/* BOTÓN HAMBURGUESA */}
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
      >
        <FaBars />
      </button>

      {/* SIDEBAR */}
      <div className={open ? "sidebar open" : "sidebar closed"}>

        <ul>

          {/* 🔥 DASHBOARD SOLO ADMIN */}
          {user.rol === "admin" && (
            <li onClick={() => navigate("/admin")}>
              <FaHome />
              {open && <span>Dashboard</span>}
            </li>
          )}

          {/*  ADMIN */}
          {user.rol === "admin" && (
            <>
              <li onClick={() => navigate("/users")}>
                <FaUsers />
                {open && <span>Ver Usuarios</span>}
              </li>

              <li onClick={() => navigate("/create-user")}>
                <FaUserPlus />
                {open && <span>Crear Usuario</span>}
              </li>

              {/* VER SOLICITUDES */}
              <li onClick={() => navigate("/admin-requests")}>
                <FaFileAlt />
                {open && <span>Solicitudes</span>}
              </li>

            </>
          )}

          {/*  EMPLOYEE */}
          {user.rol === "employee" && (
            <>
              <li onClick={() => navigate("/employee")}>
                <FaUsers />
                {open && <span>Mi Perfil</span>}
              </li>

              {/*  CREAR SOLICITUD */}
              <li onClick={() => navigate("/request")}>
                <FaFileAlt />
                {open && <span>Solicitud</span>}
              </li>
            </>
          )}

          {/*  LOGOUT */}
          <li className="logout" onClick={handleLogout}>
            <FaSignOutAlt />
            {open && <span>Salir</span>}
          </li>

        </ul>

      </div>
    </>
  );
}