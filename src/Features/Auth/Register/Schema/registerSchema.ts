import * as zod from "zod";

export const registerSchema = zod
    .object({
      name: zod.string().nonempty("Name is required").min(3).max(10),
      email: zod
        .string()
        .nonempty("Email is required")
        .email("Invalid email address"),
      password: zod.string().nonempty("Password is required").regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      ),
      rePassword: zod.string().nonempty("Please confirm your password"),
      dateOfBirth: zod
        .string()
        .nonempty("Date of Birth is required")
        .refine(
          (data) => {
            const myYear = new Date(data).getFullYear();
            const currentYear = new Date().getFullYear();
            return currentYear - myYear > 10;
          },
          { error: "You must be at least 10 years old" },
        ),
      gender: zod.enum(["male", "female"]),
    })
    .refine((data) => data.password === data.rePassword, {
      error: "Passwords do not match",
      path: ["rePassword"],
    });

export type registerDataType = zod.infer<typeof registerSchema>;