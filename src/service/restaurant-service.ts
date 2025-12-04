import { ResponseError } from "../error/response-error"
import {
    RestaurantCreateUpdateRequest,
    RestaurantResponse,
    toRestaurantResponse,
    toRestaurantResponseList
} from "../models/restaurant-model"
import { UserJWTPayload } from "../models/user-model"
import { prismaClient } from "../utils/database-util"
import { RestaurantValidation } from "../validation/restaurant-validation"
import { Validation } from "../validation/validation"

export class RestaurantService {


    static async getAllRestaurant(user: UserJWTPayload): Promise<RestaurantResponse[]> {
        const restaurants = await prismaClient.restaurant.findMany({
            where: {
                customers: {
                    some: {
                        customer_id: user.id
                    }
                }
            }
        })

        return toRestaurantResponseList(restaurants)
    }

    static async checkRestaurantOwnership(
        customerId: number,
        restaurantId: number
    ) {
        const exists = await prismaClient.customerRestaurant.findFirst({
            where: {
                customer_id: customerId,
                restaurant_id: restaurantId
            }
        })

        if (!exists) {
            throw new ResponseError(404, "Restaurant not found or you don't have access.")
        }
    }

    static async getRestaurant(
        user: UserJWTPayload,
        restaurantId: number
    ): Promise<RestaurantResponse> {

        await this.checkRestaurantOwnership(user.id, restaurantId)

        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: restaurantId }
        })

        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        return toRestaurantResponse(restaurant)
    }

    static async createRestaurant(
        user: UserJWTPayload,
        reqData: RestaurantCreateUpdateRequest
    ): Promise<string> {

        const validatedData = Validation.validate(
            RestaurantValidation.CREATE_UPDATE,
            reqData
        )

        const restaurant = await prismaClient.restaurant.create({
            data: {
                name: validatedData.name,
                description: validatedData.description,
                is_open: validatedData.is_open
            }
        })

        await prismaClient.customerRestaurant.create({
            data: {
                customer_id: user.id,
                restaurant_id: restaurant.id
            }
        })

        return "Restaurant has been created successfully!"
    }

    static async updateRestaurant(
        user: UserJWTPayload,
        req: RestaurantCreateUpdateRequest,
        restaurantId: number
    ) {
        const validatedData = Validation.validate(
            RestaurantValidation.CREATE_UPDATE,
            req
        )

        await this.checkRestaurantOwnership(user.id, restaurantId)

        await prismaClient.restaurant.update({
            where: { id: restaurantId },
            data: {
                name: validatedData.name,
                description: validatedData.description,
                is_open: validatedData.is_open
            }
        })

        return "Restaurant has been updated successfully!"
    }

    static async deleteRestaurant(user: UserJWTPayload, restaurantId: number) {
        await this.checkRestaurantOwnership(user.id, restaurantId)

        await prismaClient.customerRestaurant.deleteMany({
            where: {
                customer_id: user.id,
                restaurant_id: restaurantId
            }
        })

        await prismaClient.restaurant.delete({
            where: { id: restaurantId }
        })

        return "Restaurant has been deleted successfully!"
    }
}
