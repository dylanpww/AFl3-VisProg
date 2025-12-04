import { prismaClient } from "../utils/database-util";
import { ResponseError } from "../error/response-error";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class CustomerService {
    static async create(name: string, phone: string, email: string, password: string) {
        const exists = await prismaClient.customer.findFirst({ where: { email } });
        if (exists) {
            throw new ResponseError(400, "Email already registered");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        return prismaClient.customer.create({
            data: {
                name,
                phone,
                email,
                password: hashedPassword
            }
        });
    }

    static async login(email: string, password: string) {

        const customer = await prismaClient.customer.findFirst({
            where: { email }
        });
        if (!customer) {
            throw new ResponseError(404, "Email not found");
        }

        const match = await bcrypt.compare(password, customer.password);
        if (!match) {
            throw new ResponseError(401, "Wrong password");
        }

        const token = jwt.sign(
            {
                id: customer.id,
                email: customer.email,
                name: customer.name,
            },
            process.env.JWT_SECRET_KEY as string,
            { expiresIn: "1h" }
        );

        return {
            token,
        };
    }

    static async getById(id: number) {
        const customer = await prismaClient.customer.findFirst({ where: { id } });
        if (!customer) throw new ResponseError(404, "Customer not found");
        return customer;
    }

    static async getUser() {
        const customer = await prismaClient.customer.findMany();
        if (!customer) throw new ResponseError(404, "Customer not found");
        return customer;
    }

    static async updateName(id: number, name: string) {
        const customer = await prismaClient.customer.findFirst({ where: { id } });
        if (!customer) throw new ResponseError(404, "Customer not found");

        return prismaClient.customer.update({
            where: { id },
            data: { name }
        });
    }

    static async updatePhone(id: number, phone: string) {
        const customer = await prismaClient.customer.findFirst({ where: { id } });
        if (!customer) throw new ResponseError(404, "Customer not found");

        return prismaClient.customer.update({
            where: { id },
            data: { phone }
        });
    }

    static async delete(id: number) {
        const customer = await prismaClient.customer.findFirst({ where: { id } });
        if (!customer) throw new ResponseError(404, "Customer not found");

        await prismaClient.customer.delete({
            where: { id }
        });

        return { message: "Customer deleted successfully" };
    }
}
