import { Button, Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { IoMdPersonAdd } from "react-icons/io";

export default function RegisterC() {
  const {register, handleSubmit} = useForm({
    defaultValues:{
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "female"
    }
  })

  type RegisterData = {
    name: string;
    email: string;
    password: string;
    rePassword: string;
    dateOfBirth: string;
    gender:"male" | "female";
  }

  function onSubmit(data: RegisterData) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full mx-auto flex-col gap-2">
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
      </div>

      <div>
        <div className=" block">
          <Label color="black" htmlFor="email2">
            Email:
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
          id="email2"
          {...register("email")}
          type="email"
          shadow
        />
      </div>

      <div>
        <div className=" block">
          <Label color="black" htmlFor="password">
            Password:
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
          id="password"
          {...register("password")}
          type="password"
          shadow
        />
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
      </div>

      <Button className="bg-gray-700! my-3" type="submit">
        Register
      </Button>
    </form>
  );
}
