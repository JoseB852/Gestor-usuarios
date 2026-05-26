import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./views/Login/Login";
import AdminDashboard from "./views/AdminDashboard/AdminDashboard";
import EmployeePortal from "./views/EmployeePortal/EmployeePortal";
import Layout from "./views/Layout/Layout";
import Users from "./views/Users/Users";
import CreateUser from "./views/CreateUser/CreateUser";
import EditUser from "./views/EditUser/EditUser";
import RequestForm from "./views/RequestForm/RequestForm";
import AdminRequests from "./views/AdminRequests/AdminRequests";


function App(){

 return(
   <BrowserRouter>
     <Routes>

       {/* LOGIN SIN LAYOUT */}
       <Route path="/" element={<Login />} />

       {/* TODO LO DEMÁS CON LAYOUT */}
       <Route element={<Layout />}>

         <Route path="/admin" element={<AdminDashboard />} />
         <Route path="/employee" element={<EmployeePortal />} />
         <Route path="/users" element={<Users />} />
         <Route path="/create-user" element={<CreateUser />} />
         <Route path="/edit-user/:id" element={<EditUser />} />
         <Route path="/request" element={<RequestForm />} />
         <Route path="/admin-requests" element={<AdminRequests />} />
       
       </Route>

     </Routes>
   </BrowserRouter>
 )
}

export default App;