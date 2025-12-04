import express from "express"
import { authMiddleware } from "../middleware/auth-middleware"
import { RestaurantController } from "../controller/restaurant-controller"
import { OrderController } from "../controller/order-controller"
import { UserController } from "../controller/user-controller"

export const privateRouter = express.Router()

privateRouter.use(authMiddleware)

privateRouter.get("/restaurant-list", RestaurantController.getAllRestaurant)
privateRouter.get("/restaurant-list/:restaurantId", RestaurantController.getRestaurant)
privateRouter.post("/create-restaurant", RestaurantController.createRestaurant)
privateRouter.patch("/restaurant-list/:restaurantId", RestaurantController.updateRestaurant)
privateRouter.delete("/restaurant-list/:restaurantId", RestaurantController.deleteRestaurant)

privateRouter.post("/create-order", OrderController.create);                      
privateRouter.get("/order-list", OrderController.getAll);                      
privateRouter.get("/customer/:customerId", OrderController.getByCustomer);   
privateRouter.get("/restaurant/:restaurantId", OrderController.getByRestaurant);

privateRouter.get("/user-list/:id", UserController.getById);
privateRouter.get("/user-list", UserController.getUser);                 
privateRouter.patch("/user-list/:id/name", UserController.updateName); 
privateRouter.patch("/user-list/:id/phone", UserController.updatePhone); 
privateRouter.delete("/:id", UserController.delete);   