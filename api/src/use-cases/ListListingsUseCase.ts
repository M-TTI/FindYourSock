import { Listing } from "@/entities";
import { IListingRepository } from "@/interfaces";

export class ListListingsUseCase {
    constructor(
        protected readonly listingRepository: IListingRepository,
    ) {
    }

    async execute(): Promise<Listing[]> {
        const listings: Listing[] = await this.listingRepository.findAll();

        return listings;
    }
}