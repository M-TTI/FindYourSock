import type { Express, Request, Response } from "express";
import { UserController } from "@/controllers/UserController";
import { UserRepository } from "../typeorm/repositories/UserRepository";
import { UserValidator } from "../validation/UserValidator";

export class ExpressUserRouter {
    protected userController: UserController;

    constructor(
        protected app: Express,
    ) {
        this.userController = new UserController(new UserRepository, new UserValidator);
    }

    registerRoutes() {
        this.app.post(
            "/users",
            async (req: Request, res: Response) => {
                const response = await this.userController.createUser(req);
                res.status(response.statusCode).json(response.body);
            },
        );
    }
}