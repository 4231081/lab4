import React,{useState} from "react";
import { Link, Outlet } from "react-router";
import Sidebar from "./Shop/Sidebar.jsx";

export default function Shop() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <section style={{ width: "70%" }}>
        <Outlet />
      </section>
    </div>
  );
}