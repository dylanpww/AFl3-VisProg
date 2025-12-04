import { Order, Customer, Restaurant } from "@prisma/client";

export interface OrderResponse {
    id: number;
    items_amount: number;
    ordered_at: Date;
    eta: Date;

    customer: {
        id: number;
        name: string;
        phone: string;
    };

    restaurant: {
        id: number;
        name: string;
        description: string;
        is_open: boolean;
    };
}
