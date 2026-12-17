import { Repository } from "typeorm";
import { IListingRepository } from "@/interfaces/repositories/";
import { AppDataSource } from "@orm/datasource";
import { TypeormListingEntity } from "@orm/entities";

export class ListingRepository implements IListingRepository {
    private typeOrmRepository: Repository<TypeormListingEntity>;

    constructor() {
        this.typeOrmRepository = AppDataSource.getRepository(TypeormListingEntity);
    }

    async create(listing: TypeormListingEntity): Promise<TypeormListingEntity> {
        const created = this.typeOrmRepository.create(listing)
        return await this.typeOrmRepository.save(created);
    }

    async findById(id: number): Promise<TypeormListingEntity | null> {
        return this.typeOrmRepository.findOne({where: {id}}) ?? null;
    }

    async findAll(): Promise<TypeormListingEntity[]> {
        return this.typeOrmRepository.find();
    }
}