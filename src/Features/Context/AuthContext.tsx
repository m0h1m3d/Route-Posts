import { useState } from "react";
import { authContext, type userDataType } from "./authcontext";

export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLogin, setLogin] = useState<string | null>(()=>localStorage.getItem('userToken'));
  const [user, setUser] = useState<userDataType | null>(() => {
  const savedUser = localStorage.getItem("userData");

  return savedUser ? JSON.parse(savedUser) : null;
});
  return (
    <authContext.Provider value={{ isLogin, setLogin, user, setUser }}>
      {children}
    </authContext.Provider>
  );
}
