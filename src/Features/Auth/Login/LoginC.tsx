import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa";
import { MdOutlineAttachEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { loginSchema, type loginDataType } from "./Schema/loginSchema";
import logIn from "./api/login.api";
import { useNavigate } from "react-router-dom";
import { authContext } from "../../Context/authcontext";
import axios from "axios";

export default function LoginC() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginDataType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const auth = useContext(authContext);
  if (!auth) throw new Error("no context");

  const { setLogin, setUser } = auth;

  async function onSubmit(data: loginDataType) {
    setIsLoading(true);
    try {
      const payload = await logIn(data);
      if (payload.success) toast.success("logged in succesfully");
      localStorage.setItem("userToken", payload.data.token);
      localStorage.setItem("userData", JSON.stringify(payload.data.user));
      setLogin(payload.data.token);
      setUser(payload.data.user);
      navigate("/feed");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Something went wrong");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full mx-auto flex-col gap-2"
    >
      <div>
        <div className=" block">
          <Label color="black" htmlFor="email2">
            Email:
          </Label>
        </div>
        <TextInput
          icon={MdOutlineAttachEmail}
          theme={{
            field: {
              input: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="email2"
          {...register("email")}
          type="email"
          shadow
        />
        {errors.email && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.email?.message}</span>
          </div>
        )}
      </div>

      <div>
        <div className=" block">
          <Label color="black" htmlFor="password">
            Password:
          </Label>
        </div>
        <TextInput
          icon={TbLockPassword}
          theme={{
            field: {
              input: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="password"
          {...register("password")}
          type="password"
          shadow
        />
        {errors.password && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.password?.message}</span>
          </div>
        )}
      </div>

      <Button
        className="w-full rounded-xl py-3 text-base font-extrabold text-white transition disabled:opacity-60 bg-[#00298d] hover:bg-[#001f6b] cursor-pointer"
        type="submit"
      >
        {isLoading ? <FaSpinner className="animate-spin" /> : "Login"}
      </Button>
    </form>
  );
}
