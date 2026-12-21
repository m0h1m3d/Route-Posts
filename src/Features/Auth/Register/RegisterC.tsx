import { Button, Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { IoMdPersonAdd } from "react-icons/io";
import { MdOutlineAttachEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import axios from "axios";
import { FaSpinner } from "react-icons/fa";

import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type registerDataType } from "./Schema/registerSchema";
import { signUp } from "./api/register.api";
import { useState } from "react";
import { toast } from "react-toastify";

export default function RegisterC() {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<registerDataType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "female",
    },
  });

  async function onSubmit(data: registerDataType) {
    setIsLoading(true);
    try {
      const payload = await signUp(data);
      if (payload.success) toast.success("account created");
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
          <Label color="black" htmlFor="name">
            Name:
          </Label>
        </div>
        <TextInput
          icon={IoMdPersonAdd}
          theme={{
            field: {
              input: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="name"
          {...register("name")}
          type="text"
          shadow
        />
        {errors.name && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.name?.message}</span>
          </div>
        )}
      </div>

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

      <div>
        <div className=" block">
          <Label color="black" htmlFor="repeat-password">
            rePassword
          </Label>
        </div>
        <TextInput
          theme={{
            field: {
              input: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="repeat-password"
          {...register("rePassword")}
          type="password"
          shadow
        />
        {errors.rePassword && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.rePassword?.message}</span>
          </div>
        )}
      </div>

      <div>
        <div className="block">
          <Label color="black" htmlFor="dateOfBirth">
            Date of Birth:
          </Label>
        </div>
        <TextInput
          theme={{
            field: {
              input: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="dateOfBirth"
          {...register("dateOfBirth")}
          type="date"
          shadow
        />
        {errors.dateOfBirth && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.dateOfBirth?.message}</span>
          </div>
        )}
      </div>

      <div>
        <div className="block">
          <Label color="black" htmlFor="gender">
            Gender:
          </Label>
        </div>
        <Select
          theme={{
            field: {
              select: {
                colors: {
                  gray: " bg-slate-50! text-gray-900! ",
                },
              },
            },
          }}
          id="gender"
          {...register("gender")}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </Select>
        {errors.gender && (
          <div
            className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            <span className="font-medium">{errors.gender?.message}</span>
          </div>
        )}
      </div>

      <Button
        className="w-full rounded-xl py-3 text-base font-extrabold text-white transition disabled:opacity-60 bg-[#00298d] hover:bg-[#001f6b] cursor-pointer"
        type="submit"
      >
        {isLoading ? <FaSpinner className="animate-spin" /> : "Register"}
      </Button>
    </form>
  );
}
