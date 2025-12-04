import { Request, Response, NextFunction } from "express";
import { OrderService } from "../service/order-service";

export class OrderController {

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = (req as any).user.id;
            const { restaurantId, items } = req.body;

            const result = await OrderService.createOrder(
                customerId,
                Number(restaurantId),
                Number(items)
            );

            res.status(201).json({
                message: "Order created successfully",
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const orders = await OrderService.getAllOrders();
            res.json(orders);
        } catch (error) {
            next(error);
        }
    }

    static async getByCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.customerId);
            const orders = await OrderService.getOrdersByCustomer(customerId);

            res.json(orders);
        } catch (error) {
            next(error);
        }
    }

    static async getByRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurantId = Number(req.params.restaurantId);
            const orders = await OrderService.getOrdersByRestaurant(restaurantId);

            res.json(orders);
        } catch (error) {
            next(error);
        }
    }
}
