import React, { useContext, useState } from "react";
import "./Login.css";
import { UsersContext } from "../../context/UsersContext";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const { login } = useContext(UsersContext)
  const navigate = useNavigate()

  const [user, setUser] = useState({
    email : "",
    password : ""
  })

  const handleSubmit = async(e)=>{
    e.preventDefault();
   
    const data = await login(
      user.email,
      user.password
    );
   
    console.log(data);
   
    if(!data || !data.user){
      alert("Credenciales inválidas");
      return;
    }
   
    if(data.user.rol==="admin"){
      navigate("/admin");
    }
   
    if(data.user.rol==="employee"){
      navigate("/employee");
    }
   
   }
  const handleChange = (e) =>{

    const {name, value} = e.target

    setUser({...user,[name]: value})

  }


  return (

    <div className="login-content">

      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Portal de Empleados</h1>
        <p>Acceso seguro al sistema</p>

        <label>Correo</label>
        <input
          type="email"
          placeholder="correo@empresa.com"
          name= "email"
          value={user.email}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Ingrese password"
          name="password"
          value={user.password}
          onChange={handleChange}
        />

        <button type="submit">
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}