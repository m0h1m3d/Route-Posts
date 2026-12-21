import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { authContext } from "../../Features/Context/authcontext";
import { IoHomeOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { LuMessageCircle } from "react-icons/lu";
import { IoIosMenu } from "react-icons/io";
import DecodeToken from "../../Utilities/jwtDecode";
import { useQuery } from "@tanstack/react-query";
import { getNotification } from "../../Features/Notifications/API/get-notification.api";

export default function NavbarC() {
  const { data:notif } = useQuery({
      queryKey: ["notifications"],
      queryFn: getNotification,
    });
    
  const data = useContext(authContext);
  const navigate = useNavigate();
  if (!data) throw new Error("no context");

  const { user, setUser, setLogin } = data;

  function logOut() {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    setUser(null);
    setLogin(null);
    navigate("/");
  }
  const getLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1 transition-all font-extrabold px-3 py-2 rounded-xl ${
      isActive
        ? "text-[#1F6FE5] bg-white"
        : "text-slate-600 hover:text-slate-900"
    }`;
  return (
    <Navbar fluid rounded className="bg-white/95! ">
      <NavbarBrand href="https://flowbite-react.com">
        <img src="/logo.png" className="h-10 mr-3 rounded" alt="logo" />
        <h3>Route Posts</h3>
      </NavbarBrand>
      <div className="flex gap-1 bg-slate-50 border-[0.5px] border-slate-400 transition-all hover:bg-slate-100 rounded-full p-1 items-center md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <div className="flex items-center cursor-pointer transition-all">
              {" "}
              <Avatar alt="User settings" img="/def-pf.png" rounded />
              <span className="text-sm">{user?.username}</span>
              <IoIosMenu className="text-xl text-slate-500" />
            </div>
          }
        >
          {user && (
            <DropdownHeader>
              <span className="block truncate text-sm font-medium">
                {user?.email}
              </span>
            </DropdownHeader>
          )}
          <Link to={`/profile/${DecodeToken()}`} className="text-sm block hover:bg-gray-600  p-4">Profile</Link>
          <DropdownItem>Settings</DropdownItem>
          <DropdownDivider />
          <DropdownItem onClick={logOut}>Log out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>

      <NavbarCollapse className="bg-slate-100 p-1 rounded-2xl -ml-20">
        <NavLink to="/feed" className={getLinkClasses}>
          <IoHomeOutline className="text-xl" />
          Feed
        </NavLink>

        <NavLink to={`/profile/${DecodeToken()}`} className={getLinkClasses}>
          <IoPersonOutline className="text-xl" />
          Profile
        </NavLink>

        <NavLink to="/notifications" className={getLinkClasses}>
        
          <div className="relative">
            <span className="absolute right-2 -top-2 inline-flex min-w-4 items-center justify-center rounded-full bg-[#ef4444] px-1 text-2xs z-2 font-black leading-4 text-white">{notif?.data.notifications.length}</span>
          <LuMessageCircle className="text-xl relative"/>
          </div>

          Notifications
        </NavLink>
      </NavbarCollapse>
    </Navbar>
  );
}
