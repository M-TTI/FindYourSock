export interface IUserRepository {
    create(): Promise<void>
    findById(id: string): Promise<void>
    findByEmail(email: string): Promise<void>
}