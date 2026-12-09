import { Navigate } from "react-router-dom";

export default function MainRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const isToken = localStorage.getItem("userToken");

 const returned =  isToken ? <Navigate to={"/feed"}></Navigate> : children;
 return returned;
}
