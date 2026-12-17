import { IUserRepository } from '@/interfaces/repositories';
import { EntityManager } from 'typeorm';

export class UserController {
    constructor(
        protected entityManager: EntityManager, 
        protected userRepository: IUserRepository
    ) {
        
    }
}