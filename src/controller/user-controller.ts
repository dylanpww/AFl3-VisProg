import { Request, Response, NextFunction } from "express";
import { CustomerService } from "../service/user-service";

export class UserController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const { name, phone, email, password } = req.body;

            const result = await CustomerService.create(name, phone, email, password);

            res.status(201).json({ data: result });
        } catch (error) {
            next(error);
        }
    }

    static async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;

            const result = await CustomerService.login(email, password);
            res.status(200).json(result);

        } catch (error) {
            next(error);
        }
    }

    static async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);

            const result = await CustomerService.getById(id);

            res.status(200).json({ data: result });
        } catch (error) {
            next(error);
        }
    }

        static async getUser(req: Request, res: Response, next: NextFunction) {
        try {
        

            const result = await CustomerService.getUser();

            res.status(200).json({ data: result });
        } catch (error) {
            next(error);
        }
    }

    static async updateName(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const { name } = req.body;

            const result = await CustomerService.updateName(id, name);

            res.status(200).json({ data: result });
        } catch (error) {
            next(error);
        }
    }

    static async updatePhone(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const { phone } = req.body;

            const result = await CustomerService.updatePhone(id, phone);

            res.status(200).json({ data: result });
        } catch (error) {
            next(error);
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);

            const result = await CustomerService.delete(id);

            res.status(200).json({ data: result });
        } catch (error) {
            next(error);
        }
    }
}
