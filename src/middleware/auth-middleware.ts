import { NextFunction, Response } from "express";
import { UserRequest } from "../models/user-request-model";
import { ResponseError } from "../error/response-error";
import { verifyToken } from "../utils/jwt-util";

export const authMiddleware = (
    req: UserRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers["authorization"];

        if (!authHeader) {
            return next(new ResponseError(401, "Unauthorized user! No token provided"));
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return next(new ResponseError(401, "Unauthorized user! Invalid token format"));
        }

        const payload = verifyToken(token);

        if (!payload) {
            return next(new ResponseError(401, "Unauthorized user! Token invalid"));
        }
        req.user = payload;

        return next();

    } catch (error) {
        return next(new ResponseError(401, "Unauthorized user! Token verification failed"));
    }
};
