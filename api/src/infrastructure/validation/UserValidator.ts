import { User } from "@/entities";
import { IValidator } from "@/interfaces/IValidator";
import zod, { z } from "zod";

export class UserValidator implements IValidator<User, boolean> {
    static zodSchema = zod.object({
        username: zod.string().trim().min(3).max(20),
        email: zod.string().trim().toLowerCase().pipe(zod.email()),
    });

    async validate(user: User): Promise<boolean> {
        return UserValidator.zodSchema.safeParse(user).success;
    }
}