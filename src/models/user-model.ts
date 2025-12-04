import { generateToken } from "../utils/jwt-util"
import { Customer } from "@prisma/client"


export interface UserJWTPayload {
    id: number
    name: string
    phone: string
    email: string
}

export interface RegisterUserRequest {
    name: string
    phone: string
    email: string
    password: string
}

export interface LoginUserRequest {
    email: string
    password: string
}

export interface UserResponse {
    token: string
}

export function toUserResponse(user: Customer): UserResponse {
    return {
        token: generateToken(
            {
                id: user.id,
                name: user.name,
                phone: user.phone,
                email: user.email,
            },
            "1h"
        ),
    }
}

