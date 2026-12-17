import { User } from "@/entities";
import { IUserRepository } from "@/interfaces";
import { IValidator } from "@/interfaces/IValidator";

export class CreateUserUseCase {
    constructor(
        protected readonly userRepository: IUserRepository,
        protected readonly userValidator: IValidator<User, boolean>
    ) {
    }

    async execute(user: User) {
        const isValid = await this.userValidator.validate(user);

        if (!isValid) {
            return false
        } else {
            await this.userRepository.create(user);

            return true;
        }
    }
}