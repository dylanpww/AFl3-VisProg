import { z, ZodType } from "zod";

export class RestaurantValidation {
    static readonly CREATE_UPDATE: ZodType = z.object({
        name: z
            .string({ message: "Restaurant name must be a string!" })
            .min(1, { message: "Restaurant name cannot be empty!" }),

        description: z
            .string({ message: "Description must be a string!" })
            .min(1, { message: "Description cannot be empty!" }),

        is_open: z
            .boolean({ message: "is_open must be a boolean!" }),
    });
}
