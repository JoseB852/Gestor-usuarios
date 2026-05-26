import React, { createContext, useEffect, useState } from "react";
export const UsersContext = createContext();
export const UsersProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState([])
  const [admins, setAdmins] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [email, setEmail] = useState([])

  const login = async (email, password) => {
    const res = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    console.log("LOGIN RESPONSE:", data);
    if (data.success && data.user) {
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  };

  const createUser = (userData) => {
    return fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    })
      .then(async (response) => {

        const data = await response.json();

        console.log("STATUS:", response.status);
        console.log("BACKEND RESPONSE:", data);

        if (!response.ok) {
          throw new Error(data.message || "Error al crear usuario");
        }


        return data;
      });
  };

  const getAdminData = () => {
    fetch("http://localhost:3000/usuarios/dashboard", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("ADMIN DASHBOARD:", data);

        setAdmins(data.admins);
        setEmployees(data.employees);
      })
      .catch((err) => console.log(err));
  };

  const getUsers = () => {
    fetch("http://localhost:3000/usuarios", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then((response) => {
        console.log(response)
        return response.json()
      })
      .then((datos) => {
        console.log(datos)
        setProfile(datos.data)
      })
  }

  const deleteUser = (id) => {
    fetch(`http://localhost:3000/usuarios/${id}`, {
      method: 'DELETE'
    })
      .then((response) => {
        console.log("STATUS:", response.status);

        if (!response.ok) {
          throw new Error("Error al eliminar");
        }

        // ⚠️ NO uses response.json() si no estás seguro
        return response.text();
      })
      .then(() => {
        console.log("Eliminado correctamente");

        setProfile((prev) =>
          prev.filter(user => user.id !== id)
        );
      })
      .catch((error) => {
        console.error("ERROR DELETE:", error);
      });
  };


  const updateUser = async (updatedUser, id) => {

    try {
  
      const response = await fetch(`http://localhost:3000/usuarios/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updatedUser),
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      if (!response.ok) {
        throw new Error("Error al actualizar");
      }
  
      const datos = await response.json();
  
      console.log("USUARIO ACTUALIZADO:", datos);
  
      const userActualizado = datos.data || datos;
  
      setProfile((prevUsuarios) =>
        prevUsuarios.map((u) =>
          u.id === Number(id)
            ? { ...u, ...userActualizado }
            : u
        )
      );
  
      return userActualizado;
  
    } catch (err) {
      console.error("Error al actualizar el usuario", err);
    }
  };
  const sendEmail = async (formData) => {
    try {
      const response = await fetch("http://localhost:3000/usuarios/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      }
      );

      const data = await response.json();
      console.log("EMAIL RESPONSE:", data);

      if (!response.ok) {
        throw new Error(data.message || "Error enviando solicitud");
      }

      return data;
    } catch (error) {
      console.error("ERROR EMAIL:", error);
    }
  };

  const getSolicitud = () => {
    fetch("http://localhost:3000/usuarios/solicitudes", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
      .then((response) => {
        console.log(response)
        return response.json()
      })
      .then((data) => {
        setEmail(data.data)
        
      })
      .catch((err)=>{
        console.error("Error al obtener la solicitud", err)
      })
  }



  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
  
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);


  useEffect(() => {
    getUsers();

    if (user?.rol === "admin") {
      getAdminData();
    }

    getSolicitud()

  }, [user]);

  return (
    <UsersContext.Provider value={{ user, login, logout, createUser, getUsers, profile, deleteUser, admins, employees, updateUser, sendEmail, getSolicitud, email }}>
      {children}
    </UsersContext.Provider>
  );
};