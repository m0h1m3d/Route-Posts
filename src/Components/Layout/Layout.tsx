import { Outlet } from "react-router-dom";
import NavbarC from "./NavbarC";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div>
      <NavbarC></NavbarC>
      <div className="mx-auto max-w-7xl px-3 py-3.5">
        <Outlet />
      </div>
      <Footer></Footer>
    </div>
  );
}
