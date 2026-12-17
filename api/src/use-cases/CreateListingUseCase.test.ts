import { zocker } from "zocker";
import { Listing } from "@/entities";
import { IListingRepository, IValidator } from "@/interfaces";
import { TypeormListingEntity } from "@/infrastructure/typeorm/entities";
import type { Mocked } from "jest-mock";
import { ListingValidator } from "@/infrastructure/validation/ListingValidator";
import { CreateListingUseCase } from "./CreateListingUseCase";

let mockRepo: Mocked<IListingRepository>;
let mockValidator: Mocked<IValidator<Listing, boolean>>;

beforeAll(() => {
    mockRepo = {
        create: jest.fn(),
        findById: jest.fn(),
        findAll: jest.fn(),
    }
    mockValidator = {
        validate: jest.fn(),
    }
})

describe("CreateListingUseCase.execute", () => {
    it("should validate and create a new listing in the database", async () => {
        const mockData: Listing = zocker(ListingValidator.zodSchema).generate() as Listing;
        const useCase = new CreateListingUseCase(mockRepo, mockValidator);
        expect(await useCase.execute(mockData))
    })
});

test('test mockData', () => {
    const mockData = zocker(ListingValidator.zodSchema).generate();
    console.log(mockData)
})