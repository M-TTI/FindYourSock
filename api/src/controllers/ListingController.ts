import { Listing } from "@/entities";
import { IListingRepository, IRequest, IResponse } from "@/interfaces";
import { IValidator } from "@/interfaces/IValidator";
import { CreateListingUseCase, ListListingsUseCase } from "@/use-cases";

export class ListingController {
    constructor(
        protected readonly listingRepository: IListingRepository,
        protected readonly listingValidator: IValidator<Listing, boolean>,
    ) {
    }

    async createListing(req: IRequest): Promise<IResponse> {
        const createListingUseCase = new CreateListingUseCase(
            this.listingRepository,
            this.listingValidator,
        );

        const listing: Listing = req.body;

        const isValid = await createListingUseCase.execute(listing);

        if (!isValid) {
            return { statusCode: 500, body: { message: "Internal error while creating new listing." }};
        }
        
        return { statusCode: 200, body: { message: "Success" } };
    }

    async listListing(req: IRequest): Promise<IResponse> {
        const listListingUseCase = new ListListingsUseCase(
            this.listingRepository,
        );

        try {
            const listings = await listListingUseCase.execute();
            return { statusCode: 200, body: listings };
        } catch (e) {
            return { statusCode: 500, body: { message: "Internal error while fetching listings." } };
        }

    }
}