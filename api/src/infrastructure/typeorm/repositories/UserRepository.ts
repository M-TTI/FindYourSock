import type { Repository } from 'typeorm';
import type {IUserRepository} from '@/interfaces/repositories/IUserRepository.js';
import { AppDataSource } from '@orm/datasource.js';
import { TypeormUserEntity } from '@/entities/TypeormUserEntity.js';

export class UserRepository implements IUserRepository {
    private typeOrmRepository: Repository<TypeormUserEntity>;

    constructor() {
        this.typeOrmRepository = AppDataSource.getRepository(TypeormUserEntity);
    }

    async create(user: TypeormUserEntity): Promise<TypeormUserEntity> {
        const created = this.typeOrmRepository.create(user);
        return await this.typeOrmRepository.save(created);
    }

    async findById(id: number): Promise<TypeormUserEntity|null> {
        return this.typeOrmRepository.findOne({where: {id}}) ?? null;
    }

    async findByEmail(email: string): Promise<TypeormUserEntity|null> {
        return this.typeOrmRepository.findOne({where: {email}}) ?? null;
    }
}