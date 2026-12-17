import {Column, Entity, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {BaseEntity} from "./BaseEntity.js";
import {User} from "./User.js";

@Entity("listing")
export class Listing extends BaseEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column("varchar", { length: 255 })
    title!: string;

    @Column("text", { nullable: true })
    description!: string;

    @Column("float")
    price!: number;

    @ManyToOne(() => User, (user) => user.listings)
    user!: User;
}