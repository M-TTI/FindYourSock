import { Entity, User } from '.';

export class Listing extends Entity {
    id!: number;
    title!: string;
    description!: string|null;
    price!: number;
    user!: User;
}