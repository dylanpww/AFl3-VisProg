import { prismaClient } from "../utils/database-util";
import { ResponseError } from "../error/response-error";

export class OrderService {
    static async createOrder(customerId: number, restaurantId: number, items: number) {
        if (items <= 0) {
            throw new ResponseError(400, "Items must be greater than 0");
        }

        const customer = await prismaClient.customer.findFirst({
            where: { id: customerId },
        });
        if (!customer) throw new ResponseError(404, "Customer not found");

        const restaurant = await prismaClient.restaurant.findFirst({
            where: { id: restaurantId },
        });
        if (!restaurant) throw new ResponseError(404, "Restaurant not found");

        const etaMinutes = items * 10 + 10;
        const etaTime = new Date(Date.now() + etaMinutes * 60000);

        const order = await prismaClient.order.create({
            data: {
                items_amount: items,
                customer_id: customerId,
                restaurant_id: restaurantId,
                eta: etaTime,
            },
        });

        return order;
    }

    static async getAllOrders() {
        return prismaClient.order.findMany({
            include: {
                customer: {
                    select: {
                        id:true,
                        name: true,
                        phone: true
                    }
                },
                restaurant: {
                    select: {
                        id:true,
                        name: true,
                        is_open: true
                    }
                } 
            }
        });
    }

    static async getOrdersByCustomer(customerId: number) {
        return prismaClient.order.findMany({
            where: { customer_id: customerId },
            include: { restaurant: true },
        });
    }

    static async getOrdersByRestaurant(restaurantId: number) {
        return prismaClient.order.findMany({
            where: { restaurant_id: restaurantId },
            include: { customer: true },
        });
    }

    static async getOrderByTime(orderId: number) {
        return prismaClient.order.findFirst({
            where: { id: orderId },
        });
    }
}
