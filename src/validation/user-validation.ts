import { z, ZodType } from "zod";

export class UserValidation {
    static readonly REGISTER: ZodType = z.object({
        name: z
            .string({
                error: "Name must be a string!",
            })
            .min(1, {
                error: "Name cannot be empty!",
            }),
        phone: z
            .string({
                error: "Phone number must be a string!",
            })
            .min(1, {
                error: "Phone number cannot be empty!",
            }),
        email: z
            .string({
                error: "Email must be a string!",
            })
            .email({
                error: "Email format is invalid!",
            })
            .min(1, {
                error: "Email cannot be empty!",
            }),
        password: z
            .string({
                error: "Password must be a string!",
            })
            .min(8, {
                error: "Password must contain at least 8 characters!",
            }),
    });

    static readonly LOGIN: ZodType = z.object({
        email: z
            .string({
                error: "Email must be a string!",
            })
            .email({
                error: "Email format is invalid!",
            })
            .min(1, {
                error: "Email cannot be empty!",
            }),
        password: z
            .string({
                error: "Password must be a string!",
            })
            .min(8, {
                error: "Password must contain at least 8 characters!",
            }),
    });
}
