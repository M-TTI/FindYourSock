import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '@/entities/index.js';
import { Listing } from '@/entities/index.js';

@Entity()
export class TypeormUserEntity extends BaseEntity implements User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    username!: string;

    @Column()
    email!: string;

    @OneToMany(() => Listing, (listing) => listing.user)
    listings!: Listing[];
}