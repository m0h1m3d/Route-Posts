import { Outlet } from "react-router-dom";
import NavbarC from "./NavbarC";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div>
      <NavbarC></NavbarC>
      <Outlet />
      <Footer></Footer>
    </div>
  )
}