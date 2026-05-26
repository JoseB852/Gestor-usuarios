import React from "react";
import { useParams } from "react-router-dom";
import UserForm from "../../components/UserForm/UserForm";

export default function EditUser() {

  const { id } = useParams();

  return (
    <div className="create-user-container">
      <h1>Editar Usuario {id}</h1>
      <UserForm />
    </div>
  );
}