import { IUserRepository } from "@/interfaces/repositories";
import { IRequest, IResponse } from "@/interfaces";
import { User } from "@/entities";
import { CreateUserUseCase } from "@/use-cases";
import { IValidator } from "@/interfaces/IValidator";

export class UserController {
    constructor(
        protected readonly userRepository: IUserRepository,
        protected readonly userValidator: IValidator<User, boolean>,
    ) { }

    async createUser(req: IRequest): Promise<IResponse> {
        const createUserUseCase = new CreateUserUseCase(
            this.userRepository,
            this.userValidator,
        );

        const user: User = req.body;

        const isValid = await createUserUseCase.execute(user);

        if (!isValid) {
            return { statusCode: 500, body: { message: "Internal error while creating new user." }};
        }
        
        return { statusCode: 200, body: { message: "Success" } };
    }
}