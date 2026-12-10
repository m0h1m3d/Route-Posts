import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import AuthContextProvider from "./Features/Context/AuthContext.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {ReactQueryDevtools}from "@tanstack/react-query-devtools";
const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <AuthContextProvider>
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false}/>
      <App />
    </QueryClientProvider>
  </AuthContextProvider>,
);
