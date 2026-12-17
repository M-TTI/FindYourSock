import { Entity, Listing } from '.';

export class User extends Entity {
    id!: number;
    username!: string;
    email!: string;
    listings!: Listing[];
}