import { Listing } from "@/entities";
import { IValidator } from "@/interfaces/IValidator";
import zod from "zod";

export class ListingValidator implements IValidator<Listing, boolean> {
    static zodSchema = zod.object({
        price: zod.coerce.number().positive().multipleOf(0.01),
        title: zod.string().trim().min(1).max(255),
        description: zod.string().trim().optional(),
        user: zod.object({ id: zod.int().positive() }),
    });

    async validate(listing: Listing): Promise<boolean> {
        return ListingValidator.zodSchema.safeParse(listing).success;
    }
}