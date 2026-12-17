import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User, Listing } from '@/entities';

@Entity()
export class TypeormListingEntity implements Listing {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;

    @Column()
    description!: string|null;

    @Column()
    price!: number;

    @ManyToOne(() => User, (user) => user.listings)
    user!: User;
}