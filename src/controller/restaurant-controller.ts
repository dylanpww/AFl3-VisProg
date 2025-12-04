import { NextFunction, Response } from "express"
import { UserRequest } from "../models/user-request-model"
import { RestaurantService } from "../service/restaurant-service"
import { RestaurantCreateUpdateRequest } from "../models/restaurant-model"

export class RestaurantController {


    static async getAllRestaurant(
        req: UserRequest,
        res: Response,
        next: NextFunction
    ) {
        try {
            const response = await RestaurantService.getAllRestaurant(req.user!)

            res.status(200).json({
                data: response
            })
        } catch (error) {
            next(error)
        }
    }

    static async getRestaurant(req: UserRequest, res: Response, next: NextFunction) {
        try {
            const restaurantId = Number(req.params.restaurantId)

            const response = await RestaurantService.getRestaurant(req.user!, restaurantId)

            res.status(200).json({
                data: response
            })
        } catch (error) {
            next(error)
        }
    }


    static async createRestaurant(
        req: UserRequest,
        res: Response,
        next: NextFunction
    ) {
        try {
            const reqData = req.body as RestaurantCreateUpdateRequest

            const response = await RestaurantService.createRestaurant(
                req.user!,
                reqData
            )

            res.status(201).json({
                data: response
            })
        } catch (error) {
            next(error)
        }
    }


    static async updateRestaurant(
        req: UserRequest,
        res: Response,
        next: NextFunction
    ) {
        try {
            const reqData = req.body as RestaurantCreateUpdateRequest
            const restaurantId = Number(req.params.restaurantId)

            const response = await RestaurantService.updateRestaurant(
                req.user!,
                reqData,
                restaurantId
            )

            res.status(200).json({
                data: response
            })
        } catch (error) {
            next(error)
        }
    }


    static async deleteRestaurant(
        req: UserRequest,
        res: Response,
        next: NextFunction
    ) {
        try {
            const restaurantId = Number(req.params.restaurantId)

            const response = await RestaurantService.deleteRestaurant(
                req.user!,
                restaurantId
            )

            res.status(200).json({
                data: response
            })
        } catch (error) {
            next(error)
        }
    }
}
