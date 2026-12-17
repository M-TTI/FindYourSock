import { Listing } from "@/entities";
import { IListingRepository } from "@/interfaces";
import { IValidator } from "@/interfaces/IValidator";

export class CreateListingUseCase {
    constructor(
        protected readonly listingRepository: IListingRepository,
        protected readonly listingValidator: IValidator<Listing, boolean>
    ) {
    }

    async execute(listing: Listing): Promise<boolean> {
        const isValid = await this.listingValidator.validate(listing);

        if (!isValid) {
            return false;
        } else {
            await this.listingRepository.create(listing);
            
            return true;
        }
    }
}