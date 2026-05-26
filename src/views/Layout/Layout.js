import Sidebar from "../../components/sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="app">

      <Sidebar />

      <main className="content">
        <Outlet />
      </main>

    </div>
  );
}