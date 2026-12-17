import type { User } from '@/entities'

export interface IUserRepository {
    create(user: User): Promise<User>
    findById(id: number): Promise<User|null>
    findByEmail(email: string): Promise<User|null>
}