import { createContext, type Dispatch, type SetStateAction } from "react";

export type userDataType =  {
    username: string,
    email: string,
  } 
type authContextType = {
  isLogin: string | null;
  setLogin: Dispatch<SetStateAction<string | null>>;
  setUser: Dispatch<SetStateAction<userDataType | null>>;
  user: userDataType | null;
};
export const authContext = createContext<authContextType | null>(null);
