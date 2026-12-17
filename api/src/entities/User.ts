import {Entity, PrimaryGeneratedColumn, Column, OneToMany} from "typeorm";
import {BaseEntity} from "./BaseEntity.js";

@Entity("users")
export class User extends BaseEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column("varchar", { length: 20 })
    username!: string;

    @Column("varchar", { length: 255, unique: true })
    email!: string;

    @OneToMany()
}