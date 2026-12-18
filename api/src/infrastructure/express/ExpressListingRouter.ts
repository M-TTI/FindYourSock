import {ListingController} from "@/controllers/ListingController";
import {ListingRepository} from "@orm/repositories/ListingRepostiory";
import {ListingValidator} from "@/infrastructure/validation/ListingValidator";
import {Express, Request, Response} from "express";

export class ExpressListingRouter {
    protected listingController: ListingController;

    constructor(
        protected app: Express,
    ) {
        this.listingController = new ListingController(new ListingRepository(), new ListingValidator());
    }

    registerRoutes() {
        this.app.get(
            "/listings",
            async (req: Request, res: Response) => {
                const response = await this.listingController.listListing(req);
                res.status(response.statusCode).json(response.body);
            },
        );

        this.app.post(
            "/listings",
            async (req: Request, res: Response) => {
                const response = await this.listingController.createListing(req);
                res.status(response.statusCode).json(response.body);
            }
        )
    }
}