import React from "react";
import UserForm from "../../components/UserForm/UserForm";
import "./CreateUser.css";

export default function CreateUser() {
  return (
    <div className="create-user-container">
      <h1>Crear Usuario</h1>
      <UserForm />
    </div>
  );
}