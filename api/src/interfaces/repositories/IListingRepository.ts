import { TypeormListingEntity } from '@/infrastructure/typeorm/entities/TypeormListingEntity'

export interface IListingRepository {
    create(listing: TypeormListingEntity): Promise<TypeormListingEntity>
    findById(id: number): Promise<TypeormListingEntity|null>
    findAll(): Promise<TypeormListingEntity[]>
}