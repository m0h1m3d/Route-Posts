import * as zod from "zod";

export const loginSchema = zod
    .object({
      email: zod
        .string()
        .nonempty("Email is required")
        .email("Invalid email address"),
      password: zod.string().nonempty("Password is required").regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password is not correct",
      )
    });

export type loginDataType = zod.infer<typeof loginSchema>;