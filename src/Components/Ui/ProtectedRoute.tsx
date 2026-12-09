import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const isToken = localStorage.getItem("userToken");

 const returned =  isToken ? children : <Navigate to={"/"}></Navigate>;
 return returned;
}
